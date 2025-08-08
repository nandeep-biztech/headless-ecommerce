## Prerequisites

- Ensure you have [Docker](https://docs.docker.com/get-docker/) installed and running on your machine.
- Ensure you have [Git](https://git-scm.com/book/en/v2/Getting-Started-Installing-Git) installed.

### Setting Up the Project

Follow these steps to set up the project on your local machine:

1. Clone the Repository

   ```sh
   git clone git@git.biztechcs.lan:px-echosystem/headless-ecommerce.git
   ```

2. Change into the Project Directory

   ```sh
   cd headless-ecommerce
   ```

3. Configure Your Environment with copy sample .env file and update configurations

   ```sh
   cp .env.example .env
   ```

   Set the values as per the store details

   - If you've single store then set the details for the **NEXT_PUBLIC_STORE_DETAILS** as
     ```
     NEXT_PUBLIC_STORE_DETAILS=[{"url":{your_store_url},"store_code":{store_code_received_from_backend}}]
     ```
   - If you've multiple store then set the details for the **NEXT_PUBLIC_STORE_DETAILS** as
     ```
     NEXT_PUBLIC_STORE_DETAILS=[{"url":{your_store_url},"store_code":{store_code_received_from_backend}, {"url":{your_store_url},"store_code":{store_code_received_from_backend}}]
     ```

   Also set the all the possible locale values for **LOCALE_VALUES** which is received from the backend
   `LOCALE_VALUES=en,fr`

4. Start the Docker Container

   ```sh
   docker-compose up -d --build
   ```

5. Once the Docker container is running, you can access the application in your browser by navigating to:

   ```
   http://localhost:3000
   ```

6. Enable Git Hooks

- Run the following command to enable Git hooks in your project:

  ```sh
  npx husky install
  ```

### Stopping the Application

- To stop the application, run:

  ```sh
  docker-compose down
  ```

### Running Production Build in Local Machine

- To run the production build, run:

  ```sh
  docker build -t headless-ecommerce . && docker run -p 3000:3000 --env-file .env headless-ecommerce
  ```
