import Basepage from "./BasePage";

class Login extends Basepage{
    constructor(page) {
        super(page)
        this.usernamefield = page.locator('[id="user-name"]');
        this.passfield = page.locator('[id="password"]');
        this.loginbutton = page.locator('[id="login-button"]');
    }
    async navigatetopage() {
        await this.navigate('https://www.saucedemo.com/')
    }
    async fillingusername(usern){
        await this.fill(this.usernamefield,usern)
    }
    async fillingpassword(pass) {
        await this.fill(this.passfield,pass)
    }
    async clicksigninbtn() {
        await this.click(this.loginbutton)
    }
}
export default Login 