import { test } from "@playwright/test";
import { AuthPage } from "@pages/auth.page";
import { DashboardPage } from "@pages/dashboard.page";
import AuthSteps from "@steps/auth.steps";
import DashboardSteps from "@steps/dashboard.steps";


// ========================================================================
// тест 1: Проверка регистрации нового пользователя
// ========================================================================

test.describe("Authentication Feature @UI", () => {
  let authPage: AuthPage;
  let dashboardPage: DashboardPage;
  let authSteps: AuthSteps;
  let dashboardSteps: DashboardSteps;

  test.beforeEach(async ({ page }) => {
    await page.goto("https://www.saucedemo.com/");
  });

  test("Registration with existing username shows error @Atomic", async ({ page }) => {
    authPage = new AuthPage(page);
    authSteps = new AuthSteps(page, authPage);

    await authSteps.navigateToRegistration();
    await authSteps.fillRegistrationForm("existing_user", "Password123!", "Password123!");
    await authSteps.submitRegistration();
    await authSteps.verifyUsernameAlreadyExistsError();
  });


// ========================================================================
// тест 2: Успешная регистрация и вход в систему
// ========================================================================

  test("User can register and login successfully @Flow", async ({ page }) => {
    authPage = new AuthPage(page);
    dashboardPage = new DashboardPage(page);
    authSteps = new AuthSteps(page, authPage);
    dashboardSteps = new DashboardSteps(page, dashboardPage);

    const uniqueUsername = `user_${Date.now()}`;

    await authSteps.navigateToRegistration();
    await authSteps.fillRegistrationForm(uniqueUsername, "SecurePass123!", "SecurePass123!");
    await authSteps.submitRegistration();
    await authSteps.verifyRegistrationSuccess();

    await authSteps.navigateToLogin();
    await authSteps.fillLoginForm(uniqueUsername, "SecurePass123!");
    await authSteps.submitLogin();
    await dashboardSteps.verifyUserIsLoggedIn();
  });


// ========================================================================
// тест 3: Выход из системы
// ========================================================================

  test("User can logout from dashboard @Flow", async ({ page }) => {
    authPage = new AuthPage(page);
    dashboardPage = new DashboardPage(page);
    authSteps = new AuthSteps(page, authPage);
    dashboardSteps = new DashboardSteps(page, dashboardPage);

    await authSteps.navigateToLogin();
    await authSteps.fillLoginForm("standard_user", "secret_sauce");
    await authSteps.submitLogin();
    await dashboardSteps.verifyUserIsLoggedIn();

    await dashboardSteps.clickLogoutButton();
    await authSteps.verifyUserIsOnLoginPage();
  });


// ========================================================================
// тест 4: Проверка невалидного пароля
// ========================================================================

  test("Invalid password shows error message @Atomic", async ({ page }) => {
    authPage = new AuthPage(page);
    authSteps = new AuthSteps(page, authPage);

    await authSteps.navigateToLogin();
    await authSteps.fillLoginForm("standard_user", "wrong_password");
    await authSteps.submitLogin();
    await authSteps.verifyInvalidCredentialsError();
  });
});