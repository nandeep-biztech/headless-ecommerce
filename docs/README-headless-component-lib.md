# Using Headless Component Library in a Headless Ecommerce Project (Local Development)

## Prerequisites

- Ensure your local machine has **Node.js v22.x** installed.
  - You can check the version using this command:
    ```sh
    node -v
    ```

## Steps to Install and Link the Headless Component Library Locally

### 1. Clone the Component Library

- Navigate to the same directory where Headless Ecommerce Project is Installed, then clone it using Git

- Example for Local:
    ```sh
    cd /var/www/html

    git clone git@git.biztechcs.lan:px-echosystem/headless-component-lib.git
    ```

### 2. Install Dependencies for the Component Library

- After cloning, navigate into the Component Library package and install the dependencies.

- Example for Local:
    ```sh
    cd /var/www/html/headless-component-lib

    npm install
    ```

### 3. Link the Component Library

- Run the following command to link the custom package globally on your machine.

    ```sh
    npm link
    ```
- This will make the package available for linking into other projects.

### 4. Link the Component Library in the Headless Ecommerce Project

- Navigate to the  Headless Ecommerce Project folder and link the Component Library.

- Example for local if you have installed package at same level as Headless Ecommerce Project means at `/var/www/html`
    ```sh
    cd /var/www/html/headless-ecommerce

    npm link ../headless-component-lib --no-save
    ```

- Using `--no-save` prevents the linked package from being saved as a dependency in your package.json and package.lock.json.

### 5. Build the Component Library for using it inside Headless Ecommerce Project

- To ensure your package is built and ready for use, run the following command in the custom package directory:

    ```sh
    npm run build
    ```

- This will compile your package once.

- To continuously watch for changes in your custom package and rebuild automatically, run:

    ```sh
    npm run watch
    ```

### 6. Enable Git Hooks

 - Run the following command to enable Git hooks in your project:

    ```sh
    npx husky install
    ```

## Additional Notes

- The `npm link` process creates a symbolic link between your local package and the Headless Ecommerce project, allowing you to develop the package locally without the need to publish it.



