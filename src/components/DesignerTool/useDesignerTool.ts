import { useCallback, useState } from "react";
import { hiddenFieldValues } from "./DesignItButton/DesignIt.types";

const useDesignerTool = (hiddenFieldValues: hiddenFieldValues) => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const handleClick = useCallback(() => {
    setIsLoading(true);
    const form = document.createElement('form');
    form.method = 'POST';
    form.action = 'https://dev-headless-magento.printxpand.net/productdesigner/index/index/id/599';

    const data = {
      ID: "599",
      product: "599",
      selected_configurable_option: "",
      related_product: "",
      item: "599",
      form_key: '2NuJhVYhgHFPvJZY',
      qty: "1",
      store_id: "NQ==",
      currency_code: "VVNE",
      mage_base_url: "aHR0cHM6Ly9kZXYtaGVhZGxlc3MtbWFnZW50by5wcmludHhwYW5kLm5ldC8=",
      isPdEnable: "1",
      isEnable: "1",
      designAreaExist: "1",
      referral_url: "http://tenant1.com:3000/en/check-multi-store-product",
      rest_api_url: "aHR0cHM6Ly9kZXYtaGVhZGxlc3MtbWFnZW50by5wcmludHhwYW5kLm5ldC9yZXN0L1YxLw==",
      OAUTH_CONSUMER_KEY: "s2n4n17ghmgirjd2gluysf0ib4wnxyjs",
      OAUTH_CONSUMER_SECRET: "6g3cvx8l5d2qv04g48rayuxlndo0vfmo",
      OAUTH_TOKEN: "wuda3iwmtnclnp85w3c5lu31ipn1x2b5",
      OAUTH_TOKEN_SECRET: "z9kpsbnriqr7lgnu0emg5ueusc4os8zb",
      cssDir: "Brushyourideas_Productdesigner/dist/styles.css"
    };
    // const data = hiddenFieldValues;

    // Convert the data object to a Base64 string
    const base64Data = btoa(JSON.stringify(data));

    // Set only one hidden field value
    const input = document.createElement('input');
    input.type = 'hidden';
    input.name = 'base64Data'; // Name of the hidden field
    input.value = base64Data; // Base64 encoded data
    form.appendChild(input);

    document.body.appendChild(form);
    form.submit();
  }, []);

  return {
    isLoading,
    handleClick
  };
};

export { useDesignerTool };