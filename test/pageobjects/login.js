import { $, browser} from '@wdio/globals'
import CaseWorkPage from './casework.js'

class LoginPage extends CaseWorkPage {

    get username() {
        return $('[data-testid="login-username"]')
    }

    get password() {
        return $('[data-testid="login-password"]')
    }

    get loginButton() {
        return $('[data-testid="login-submit"]')
    }

    async loginToCaseWork(username, password) {
        await this.username.setValue(username)
        await this.password.setValue(password)
        await this.loginButton.waitForEnabled()
        await this.loginButton.click()
    }

    async openAndLoginToCaseWork() {
    await this.openCaseWork()

    if (await this.username.isDisplayed()) {
        await this.loginToCaseWork(
            process.env.Casework_Username,
            process.env.Casework_Password
        )
    }
    }

    async maximizeBrowserWindow() {
    await browser.maximizeWindow()
    }
}

export default new LoginPage()