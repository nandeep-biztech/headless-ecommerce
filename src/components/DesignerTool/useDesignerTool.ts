import { useCallback, useState } from "react";
import { hiddenFieldValues } from "./DesignItButton/DesignIt.types";

const useDesignerTool = (hiddenFieldValues: hiddenFieldValues) => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const handleClick = useCallback(() => {
    // window.location.href = 'http://localhost.headless.com/productdesigner/index/index/id/2042';
    setIsLoading(true);
    const form = document.createElement('form');
    form.method = 'GET';
    form.action = 'http://localhost.headless.com/productdesigner/index/index/id/2042';

    const data = {
      ID: "2042",
      product: "2042",
      selected_configurable_option: "",
      related_product: "",
      item: "2042",
      form_key: 'aSHQbdXJS2oCtEAM',
      qty: "1",
      store_id: "MQ==",
      currency_code: "VVNE",
      mage_base_url: "aHR0cDovL2xvY2FsaG9zdC5oZWFkbGVzcy5jb20v",
      isPdEnable: "1",
      isEnable: "1",
      designAreaExist: "1",
      referral_url: "http://localhost.headless.com/gd-test.html",
      rest_api_url: "aHR0cDovL2xvY2FsaG9zdC5oZWFkbGVzcy5jb20vcmVzdC9WMS8=",
      OAUTH_CONSUMER_KEY: "brzh58btazt23nywwb5vlllkji7j4tmf",
      OAUTH_CONSUMER_SECRET: "hwco1c61nhq231qy4wtttrigkmqjjwle",
      OAUTH_TOKEN: "bunzvo2lwibbkfib956fheo1tjckb8lt",
      OAUTH_TOKEN_SECRET: "0f79kchs2o8umm22l54uew59jybh1g0q",
      cssDir: "Brushyourideas_Productdesigner/dist/styles.css"
    };
    // const data = hiddenFieldValues;

    Object.entries(data).forEach(([key, value]) => {
      const input = document.createElement('input');
      input.type = 'hidden';
      input.name = key;
      input.value = value;
      form.appendChild(input);
    });

    document.body.appendChild(form);
    form.submit();
  }, []);

  return {
    isLoading,
    handleClick
  };
};

export { useDesignerTool };


// import { useCallback, useState } from "react";
// import { hiddenFieldValues } from "./DesignItButton/DesignIt.types";

// const useDesignerTool = (hiddenFieldValues: hiddenFieldValues) => {
//   const [isLoading, setIsLoading] = useState<boolean>(false);
//   const handleClick = useCallback(() => {
//     setIsLoading(true);
//     const form = document.createElement('form');
//     form.method = 'POST';
//     form.action = 'http://localhost.headless.com/productdesigner/index/index/id/2042';

//     const data = {
//       ID: "2042",
//       product: "2042",
//       selected_configurable_option: "",
//       related_product: "",
//       item: "2042",
//       form_key: 'aSHQbdXJS2oCtEAM',
//       qty: "1",
//       store_id: "MQ==",
//       currency_code: "VVNE",
//       mage_base_url: "aHR0cDovL2xvY2FsaG9zdC5oZWFkbGVzcy5jb20v",
//       isPdEnable: "1",
//       isEnable: "1",
//       designAreaExist: "1",
//       referral_url: "http://localhost.headless.com/gd-test.html",
//       rest_api_url: "aHR0cDovL2xvY2FsaG9zdC5oZWFkbGVzcy5jb20vcmVzdC9WMS8=",
//       OAUTH_CONSUMER_KEY: "brzh58btazt23nywwb5vlllkji7j4tmf",
//       OAUTH_CONSUMER_SECRET: "hwco1c61nhq231qy4wtttrigkmqjjwle",
//       OAUTH_TOKEN: "bunzvo2lwibbkfib956fheo1tjckb8lt",
//       OAUTH_TOKEN_SECRET: "0f79kchs2o8umm22l54uew59jybh1g0q",
//       cssDir: "Brushyourideas_Productdesigner/dist/styles.css"
//     };
//     // const data = hiddenFieldValues;

//     // Convert the data object to a Base64 string
//     const base64Data = btoa(JSON.stringify(data));

//     // Set only one hidden field value
//     const input = document.createElement('input');
//     input.type = 'hidden';
//     input.name = 'base64Data'; // Name of the hidden field
//     input.value = base64Data; // Base64 encoded data
//     form.appendChild(input);

//     document.body.appendChild(form);
//     form.submit();
//   }, []);

//   return {
//     isLoading,
//     handleClick
//   };
// };

// export { useDesignerTool };