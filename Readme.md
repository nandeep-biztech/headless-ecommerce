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

   Set the values as per the store details

   - If you've single store then set the details for the **STORE_DETAILS** as
     ```
     STORE_DETAILS=[{"url":{your_store_url},"store_code":{store_code_received_from_backend}}]
     ```
   - If you've multiple store then set the details for the **STORE_DETAILS** as
     ```
     STORE_DETAILS=[{"url":{your_store_url},"store_code":{store_code_received_from_backend}, {"url":{your_store_url},"store_code":{store_code_received_from_backend}}]
     ```

   Also set the all the possible locale values for **LOCALE_VALUES** which is received from the backend
   `LOCALE_VALUES=en,fr`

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