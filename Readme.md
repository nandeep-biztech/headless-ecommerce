# Headless Ecommerce Project (Local Development)

## Prerequisites

- Ensure your local machine has **Node.js v22.x** installed.
  - You can check the version using this command:
    ```sh
    node -v
    ```
- Ensure you have [Git](https://git-scm.com/book/en/v2/Getting-Started-Installing-Git) installed.

### Setting Up the Project

Follow these steps to set up the project on your local machine:

### 1. Clone the Repository

    ```sh
    git clone git@git.biztechcs.lan:px-echosystem/headless-ecommerce.git
    ```

### 2. Change into the Project Directory

    ```sh
    cd headless-ecommerce
    ```

### 3. Configure Your Environment with copy sample .env file and update configurations

    ```sh
    cp .env.example .env
    ```

   Set the values as per the store details you required

   Note: From backend side you need to get the store view code & store id.

| No. | URL                  | Store View Code | Store ID | Store Code in URL | NEXT_PUBLIC_STORE_DETAILS                                                                                                                                                                                                           | FinalURL            | Comment |
| --- | -------------------- | --------------- | -------- | ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------- | ------- |
| 1   | tenant1.com:3000/    | fr              | 1        | TRUE              | [{"url":"tenant1.com:3000","localeCode":"fr","storeId":1,"withCode":true}]                                                                                                                                                          | tenant1.com:3000/fr |         |
| 2   | tenant1.com:3000/    | fr              | 1        | FALSE             | [{"url":"tenant1.com:3000","localeCode":"fr","storeId":1,"withCode":false}]                                                                                                                                                         | tenant1.com:3000    |         |
| 3   | tenant1.com:3000/    | en              | 5        | TRUE              | [{"url":"tenant1.com:3000","localeCode":"en","storeId":5,"withCode":true}, {"url":"tenant1.com:3000","localeCode":"fr","storeId":1,"withCode":true}]                                                                                | tenant1.com:3000/en |         |
|     | tenant1.com:3000/    | fr              | 1        | TRUE              |                                                                                                                                                                                                                                     | tenant1.com:3000/fr |         |
| 4   | tenant1.com:3000/    | en              | 5        | FALSE             | [{"url":"tenant1.com:3000","localeCode":"en","storeId":5,"withCode":false}, {"url":"tenant1.com:3000","localeCode":"fr","storeId":1,"withCode":true}]                                                                               | tenant1.com:3000/   |         |
|     | tenant1.com:3000/    | fr              | 1        | TRUE              |                                                                                                                                                                                                                                     | tenant1.com:3000/fr |         |
| 5   | tenant1.com:3000/    | en              | 5        | FALSE             | Not Possible                                                                                                                                                                                                                        | \-                  |         |
|     | tenant1.com:3000/    | fr              | 1        | FALSE             |                                                                                                                                                                                                                                     |                     |         |
| 6   | en.tenant1.com:3000/ | en              | 5        | FALSE             | [{"url":"en.tenant1.com:3000","localeCode":"en","storeId":5,"withCode":false}, {"url":"fr.tenant1.com:3000","localeCode":"fr","storeId":1,"withCode":true}]                                                                         | en.tenant1.com:3000 |         |
|     | fr.tenant1.com:3000/ | fr              | 1        | TRUE              |                                                                                                                                                                                                                                     | fr.tenant1.com:3000 |         |
| 7   | tenant1.com:3000/    | en              | 5        | FALSE             | [{"url":"tenant1.com:3000","localeCode":"en","storeId":5,"withCode":false}, {"url":"tenant1.com:3000","localeCode":"fr","storeId":1,"withCode":true}, {"url":"it.tenant1.com:3000","localeCode":"it","storeId":6,"withCode":false}] | tenant1.com         |         |
|     | tenant1.com:3000/    | fr              | 1        | TRUE              |                                                                                                                                                                                                                                     | tenant1.com         |         |
|     | it.tenant1.com:3000/ | it              | 6        | FALSE             |                                                                                                                                                                                                                                     | it.tenant1.com      |


### 4. Install Dependencies for the Headless Ecommerce Project

- Navigate into the Headless Ecommerce Project and install the dependencies.

- Example for Local:
    ```sh
    npm install
    ```

### 5. Enable Git Hooks

- Run the following command to enable Git hooks in your project:

  ```sh
  npx husky install
  ```

### 6. Make host entry for the multiple domain

- If you have 2 domains `tenant1.com` and `tenat2.com` make host entry as below:

- First need to open `/etc/hosts` file for the host entry
    ```sh
    sudo gedit /etc/hosts (Based on the permission need to add sudo)
    ```

- Then add below entry as per your domain name

    ```
    127.0.0.1 tenant1.com
    127.0.0.1 tenant2.com
    ```

- Above domain need to add into .env file for store configuration whether it is single store or multiple store

### 7. Run below commands to starting in development/production

- To continuously watch for changes in your project and rebuilding automatically, run:

    ```sh
      npm run dev
    ``` 

- This command will start the development server, allowing you to see changes live as you make them.

- To run project in production mode on local machine, run:

    ```sh
      npm run build && npm run start
    ```

- This will first build your project for production and then start the server to serve the optimized build.