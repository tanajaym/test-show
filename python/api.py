"""
Автотесты для проверки публичного API сервиса "TypiCode".

Сценарии:
- test_get_user_posts: GET-запрос к /users/{id}/posts + валидация полей по JSON Schema
- test_update_post: PUT-запрос на обновление поста + проверка статуса и структуры ответа
- test_delete_post: DELETE-запрос на удаление поста + проверка статуса

Технологический стек:
- requests: отправка HTTP-запросов
- jsonschema: проверка структуры JSON-ответов
- allure: формирование тестовых отчётов
- pytest: запуск и управление тестами
"""

import allure
import jsonschema
import pytest
import requests


# ========================================================================
# тест 1: Получение постов конкретного пользователя
# ========================================================================

@allure.title('Получение постов пользователя по ID')
def test_get_user_posts():
    """
    1. Отправляет GET-запрос к /users/1/posts
    2. Проверяет статус-код 200
    3. Валидирует, что каждый пост содержит поля: userId, id, title, body
    """
    response = requests.get(
        url='https://jsonplaceholder.typicode.com/users/1/posts',
        timeout=15
    )

    posts_data = response.json()

    assert response.status_code == 200, f'Ошибка: получен статус {response.status_code}'

    post_schema = {
        "type": "object",
        "properties": {
            "userId": {"type": "integer"},
            "id": {"type": "string"},
            "title": {"type": "string"},
            "body": {"type": "string"}
        },
        "required": ["userId", "id", "title", "body"]
    }

    for post in posts_data:
        jsonschema.validate(post, post_schema)


# ========================================================================
# тест 2: Обновление существующего поста (PUT-запрос)
# ========================================================================

@allure.title('Обновление поста через PUT-запрос')
def test_update_post():
    """
    1. Отправляет PUT-запрос на обновление поста с ID = 1
    2. Проверяет статус-код 200
    3. Валидирует, что в ответе есть поля id, title, body, userId
    """
    updated_data = {
        "userId": 1,
        "id": 1,
        "title": "Обновлённый заголовок поста",
        "body": "Новое содержимое поста после обновления"
    }

    response = requests.put(
        url='https://jsonplaceholder.typicode.com/posts/1',
        json=updated_data,
        timeout=15
    )

    assert response.status_code == 200, f'Ожидался 200, получен {response.status_code}'

    response_json = response.json()

    update_schema = {
        "type": "object",
        "properties": {
            "userId": {"type": "integer"},
            "id": {"type": "integer"},
            "title": {"type": "string"},
            "body": {"type": "string"}
        },
        "required": ["userId", "id", "title", "body"]
    }

    jsonschema.validate(response_json, update_schema)


# ========================================================================
# тест 3: Удаление поста
# ========================================================================

@allure.title('Удаление поста по ID')
def test_delete_post():
    """
    1. Отправляет DELETE-запрос на удаление поста с ID = 1
    2. Проверяет статус-код 200
    3. Проверяет, что тело ответа пустое
    """
    response = requests.delete(
        url='https://jsonplaceholder.typicode.com/posts/1',
        timeout=10
    )

    assert response.status_code == 200, f'Ожидался 200, получен {response.status_code}'

    assert response.text == '' or response.json() == {}, 'Тело ответа не пустое'