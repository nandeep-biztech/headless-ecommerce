/* eslint-disable @typescript-eslint/no-explicit-any */
import DOMPurify from "dompurify";
import parse, {
  DOMNode,
  Element as DomElement,
  Text as DomText,
} from "html-react-parser";
import React, { useEffect, useState, useMemo } from "react";

interface Props {
  htmlContent: string;
  components?: Record<
    string,
    React.ReactElement | string | { _payload?: { value: any } }
  >;
  LinkComponent: React.ComponentType<any>;
  ImageComponent: React.ComponentType<any>;
  imagePriority?: boolean;
  isMobile?: boolean;
  storeURL: string;
}

// Constants
const VOID_ELEMENTS = new Set([
  "img",
  "input",
  "br",
  "hr",
  "meta",
  "link",
  "area",
  "base",
  "col",
  "embed",
  "source",
  "track",
  "wbr",
]);

const DOMPURIFY_CONFIG = {
  ALLOWED_TAGS: [
    "p",
    "div",
    "span",
    "a",
    "ul",
    "li",
    "strong",
    "em",
    "h1",
    "h2",
    "h3",
    "h4",
    "h5",
    "h6",
    "br",
    "placeholder",
    "svg",
    "path",
    "circle",
    "rect",
    "line",
    "polyline",
    "polygon",
    "img",
    "iframe",
  ],
  FORBID_TAGS: ["script", "style"],
  USE_PROFILES: { html: true, svg: true },
  ALLOWED_URI_REGEXP: /^(?:(?:https?|mailto|tel|callto|cid|xmpp):|[^a-z])/i,
  ADD_TAGS: ["placeholder", "iframe"],
  ADD_ATTR: [
    "target",
    "rel",
    "src",
    "srcset",
    "sizes",
    "width",
    "height",
    "loading",
    "fetchpriority",
    "frameborder",
    "allowfullscreen",
    "allow",
    "sandbox",
    "title",
  ],
  KEEP_CONTENT: true,
  RETURN_DOM: false,
  RETURN_DOM_FRAGMENT: false,
  RETURN_TRUSTED_TYPE: false,
};

const DynamicHTMLRenderer = ({
  htmlContent,
  components = {},
  ImageComponent,
  imagePriority = false,
  isMobile = false,
  LinkComponent,
  storeURL,
}: Props) => {
  const [sanitizedHtml, setSanitizedHtml] = useState("");

  // Memoized sanitized HTML
  const cleanHtml = useMemo(() => {
    if (typeof window === "undefined") return "";
    return DOMPurify.sanitize(htmlContent, DOMPURIFY_CONFIG);
  }, [htmlContent]);

  useEffect(() => {
    setSanitizedHtml(cleanHtml);
  }, [cleanHtml]);

  // Utility functions
  const convertAttributesToProps = (
    attributes: Record<string, string> = {}
  ) => {
    const props: any = {};
    Object.entries(attributes).forEach(([key, value]) => {
      if (key === "class") {
        props.className = value;
      } else if (key === "for") {
        props.htmlFor = value;
      } else {
        props[key] = value;
      }
    });
    return props;
  };

  const createReactElement = (
    tagName: string,
    attributes: Record<string, string> = {},
    children?: any[]
  ) => {
    const props = convertAttributesToProps(attributes);

    if (VOID_ELEMENTS.has(tagName)) {
      return React.createElement(tagName, props);
    }

    return React.createElement(tagName, props, children);
  };

  const renderChildren = (children: any[] = []) => {
    return children.map((child) => {
      if (child.type === "text") {
        return (child as DomText).data;
      }
      if (child.type === "tag") {
        const childElement = child as DomElement;
        const children = childElement.children?.map((grandChild) => {
          if (grandChild.type === "text") {
            return (grandChild as DomText).data;
          }
          return null;
        });
        return createReactElement(
          childElement.name,
          childElement.attribs,
          children
        );
      }
      return null;
    });
  };

  // Filter HTML to remove unwanted images before parsing
  const filterHtmlForDevice = (html: string) => {
    if (typeof window === "undefined") return html;

    // Create a temporary DOM element to parse and filter the HTML
    const tempDiv = document.createElement("div");
    tempDiv.innerHTML = html;

    // Find all img elements and remove unwanted ones
    const images = tempDiv.querySelectorAll("img");
    images.forEach((img) => {
      const dataMobile = img.getAttribute("data-mobile");
      const dataDesktop = img.getAttribute("data-desktop");

      let shouldKeep = false;

      if (dataMobile === "true" && dataDesktop === "true") {
        // If both attributes are true, keep on both devices
        shouldKeep = true;
      } else if (dataMobile === "true" && dataDesktop !== "true") {
        // Only keep on mobile
        shouldKeep = isMobile;
      } else if (dataDesktop === "true" && dataMobile !== "true") {
        // Only keep on desktop
        shouldKeep = !isMobile;
      } else if (!dataMobile && !dataDesktop) {
        // No data attributes, keep on both devices
        shouldKeep = true;
      } else {
        // If data-mobile is false or data-desktop is false, don't keep
        shouldKeep = false;
      }

      if (!shouldKeep) {
        img.remove();
      }
    });

    return tempDiv.innerHTML;
  };

  const parseHtmlWithComponents = (html: string) =>
    parse(html, {
      replace: (node: DOMNode) => {
        if (node.type !== "tag") return undefined;

        const element = node as DomElement;
        const { name: tagName, attribs = {} } = element;

        // Handle placeholders
        if (tagName === "placeholder") {
          const textNode = element.children?.[0] as DomText;
          const key = textNode?.data?.trim();
          if (key && key in components) {
            const component = components[key];
            if (typeof component === "string") return <>{component}</>;
            if (React.isValidElement(component)) return component;
            return component._payload?.value;
          }
        }

        // Handle links
        if (tagName === "a" && attribs.href) {
          const isExternalLink = /^(https?|mailto|tel):/.test(attribs.href);
          const hasSpecialAttributes =
            attribs.download ||
            attribs.target === "_blank" ||
            attribs.hreflang ||
            attribs.type ||
            attribs.accesskey ||
            attribs.tabindex;

          if (isExternalLink || hasSpecialAttributes) {
            return (
              <a
                href={attribs.href}
                target={attribs.target}
                rel={attribs.rel}
                title={attribs.title}
                className={attribs.class}
                download={attribs.download}
                hrefLang={attribs.hreflang}
                type={attribs.type}
                id={attribs.id}
                tabIndex={
                  attribs.tabindex ? parseInt(attribs.tabindex, 10) : undefined
                }
                accessKey={attribs.accesskey}
              >
                {renderChildren(element.children)}
              </a>
            );
          }

          if (LinkComponent) {
            return (
              <LinkComponent
                href={`${storeURL}${attribs.href}`}
                className={attribs.class}
                title={attribs.title}
                id={attribs.id}
              >
                {renderChildren(element.children)}
              </LinkComponent>
            );
          }
        }

        // Handle iframes
        if (tagName === "iframe" && attribs.src) {
          return (
            <iframe
              src={attribs.src}
              width={attribs.width ? parseInt(attribs.width, 10) : undefined}
              height={attribs.height ? parseInt(attribs.height, 10) : undefined}
              allowFullScreen={attribs.allowfullscreen === "true"}
              allow={attribs.allow}
              sandbox={attribs.sandbox}
              title={attribs.title}
              className={attribs.class}
              style={{
                border: attribs.frameborder === "1" ? "1px solid" : "none",
                overflow: attribs.scrolling === "no" ? "hidden" : "auto",
              }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          );
        }

        // Handle images (now simplified since filtering happens at HTML level)
        if (tagName === "img" && ImageComponent && attribs.src) {
          return (
            <ImageComponent
              src={attribs.src}
              alt={attribs.alt || ""}
              width={attribs.width ? parseInt(attribs.width, 10) : undefined}
              height={attribs.height ? parseInt(attribs.height, 10) : undefined}
              priority={imagePriority}
              fetchPriority={imagePriority ? "high" : undefined}
              className={attribs.class}
            />
          );
        }

        return undefined;
      },
    });

  const htmlWithPlaceholders = sanitizedHtml.replace(
    /{{(\w+)}}/g,
    "<placeholder>$1</placeholder>"
  );

  // Filter HTML to remove unwanted images before parsing
  const filteredHtml = filterHtmlForDevice(htmlWithPlaceholders);

  return <>{parseHtmlWithComponents(filteredHtml)}</>;
};

export default DynamicHTMLRenderer;
