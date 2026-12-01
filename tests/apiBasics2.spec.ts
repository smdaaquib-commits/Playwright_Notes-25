import { test, expect } from "@playwright/test";
import Ajv from "ajv";

// Api bearer token authentication example
test("API authentication", async ({ request }) => {

  // Step 1: Login API
  const loginResponse = await request.post(
    "https://example.com/api/login",
    {
      data: {
        username: "testuser",
        password: "password123"
      }
    }
  );

  expect(loginResponse.status()).toBe(200);

  // Step 2: Extract token
  const loginData = await loginResponse.json();

  const token = loginData.token;

  // Step 3: Use token in another API
  const userResponse = await request.get(
    "https://example.com/api/user",
    {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
  );

  expect(userResponse.status()).toBe(200);

});


// parameterized API test example

test("Verify query parameters", async ({ request }) => {

  const response = await request.get(
    "https://jsonplaceholder.typicode.com/posts",
    {
      params: {
        userId: 1
      }
    }
  );

  expect(response.status()).toBe(200);

  const data = await response.json();

  console.log(data);

  expect(data.length).toBeGreaterThan(0);

  // Verify every returned post belongs to user 1
  for (const post of data) {
    expect(post.userId).toBe(1);
  }
});


// Kind of validating the content type
//   expect(response.headers()["content-type"]).toContain("application/json");


//schema validation for API response
//
const ajv = new Ajv();

const postSchema = {
  type: "object",
  properties: {
    userId: { type: "integer" },
    id: { type: "integer" },
    title: { type: "string" },
    body: { type: "string" }
  },
  required: ["userId", "id", "title", "body"],
  additionalProperties: false
};

test("Validate API JSON Schema", async ({ request }) => {

  const response = await request.get(
    "https://jsonplaceholder.typicode.com/posts/1"
  );

  expect(response.status()).toBe(200);

  const data = await response.json();

  // Validate response against schema
  const validate = ajv.compile(postSchema);

  const isValid = validate(data);

  expect(isValid).toBe(true);

  console.log("JSON Schema validation passed!");

});



// real example of setup and teardown with API tests

test.describe("Setup and Teardown API Tests", () => {
let postId: number;
test.beforeEach(async ({ request }) => {

  // SETUP: Create test data
  const response = await request.post(
    "https://jsonplaceholder.typicode.com/posts",
    {
      data: {
        title: "Playwright Setup",
        body: "Testing API setup and teardown",
        userId: 1
      }
    }
  );

  expect(response.status()).toBe(201);

  const data = await response.json();

  postId = data.id;

  console.log("Setup completed. Post ID:", postId);
});

test("Verify created post", async ({ request }) => {

  // TEST: Verify the created post
  const response = await request.get(
    `https://jsonplaceholder.typicode.com/posts/${postId}`
  );

  expect(response.status()).toBe(200);

  const data = await response.json();

  expect(data.id).toBe(postId);

  console.log("Test execution completed");

});

test.afterEach(async ({ request }) => {

  // TEARDOWN: Delete test data
  const response = await request.delete(
    `https://jsonplaceholder.typicode.com/posts/${postId}`
  );

  expect(response.status()).toBe(200);

  console.log("Teardown completed. Post ID:", postId);
});
});











































