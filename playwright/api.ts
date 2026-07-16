import { test, expect } from "@playwright/test";


// ========================================================================
// тест 1: Создание нового питомца (POST)
// ========================================================================

test.describe("Pet Store API Tests @API", () => {
  test("POST /pet should create a new pet", async ({ request }) => {
    const newPet = {
      id: 999,
      name: "Fluffy",
      category: {
        id: 1,
        name: "Dogs"
      },
      photoUrls: ["https://example.com/photo.jpg"],
      tags: [
        {
          id: 1,
          name: "friendly"
        }
      ],
      status: "available"
    };

    const response = await request.post("https://store.swagger.io/v2/pet", {
      data: newPet
    });

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    expect(responseBody.id).toBe(999);
    expect(responseBody.name).toBe("Fluffy");
    expect(responseBody.status).toBe("available");
    expect(responseBody).toHaveProperty("category");
    expect(responseBody).toHaveProperty("photoUrls");
    expect(responseBody).toHaveProperty("tags");
  });


// ========================================================================
// тест 2: Обновление питомца (PUT)
// ========================================================================

  test("PUT /pet should update an existing pet", async ({ request }) => {
    const updatedPet = {
      id: 999,
      name: "Fluffy Updated",
      category: {
        id: 1,
        name: "Dogs"
      },
      photoUrls: ["https://example.com/new-photo.jpg"],
      tags: [
        {
          id: 2,
          name: "playful"
        }
      ],
      status: "sold"
    };

    const response = await request.put("https://petstore.swagger.io/v2/pet", {
      data: updatedPet
    });

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    expect(responseBody.id).toBe(999);
    expect(responseBody.name).toBe("Fluffy Updated");
    expect(responseBody.status).toBe("sold");
    expect(responseBody.category.name).toBe("Dogs");
  });


// ========================================================================
// тест 3: Удаление питомца (DELETE)
// ========================================================================

  test("DELETE /pet/{petId} should delete a pet", async ({ request }) => {
    const petId = 999;

    const response = await request.delete(`https://petstore.swagger.io/v2/pet/${petId}`);

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    expect(responseBody.code).toBe(200);
    expect(responseBody.type).toBe("unknown");
    expect(responseBody.message).toBe(petId.toString());
  });


// ========================================================================
// тест 4: Проверка статуса питомца (GET с параметрами)
// ========================================================================

  test("GET /pet/findByStatus should return pets by status", async ({ request }) => {
    const response = await request.get("https://petstore.swagger.io/v2/pet/findByStatus", {
      params: {
        status: "available"
      }
    });

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    expect(Array.isArray(responseBody)).toBeTruthy();
    expect(responseBody.length).toBeGreaterThan(0);

    for (const pet of responseBody) {
      expect(pet).toHaveProperty("id");
      expect(pet).toHaveProperty("name");
      expect(pet).toHaveProperty("status");
      expect(pet.status).toBe("available");
    }
  });
});