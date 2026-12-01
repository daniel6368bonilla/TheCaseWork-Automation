import { $ } from '@wdio/globals'
import Page from './page.js'

class LoginPage extends Page {

    get username() {
        return $('[data-testid="login-username"]')
    }

    get password() {
        return $('[data-testid="login-password"]')
    }

    get loginButton() {
        return $('[data-testid="login-submit"]')
        }
    async login(username, password) {
    await this.username.setValue(username)
    await this.password.setValue(password)
    await this.loginButton.waitForEnabled()
    await this.loginButton.click()
    }
    open() {
    return super.open('')
    }
}

export default new LoginPage()