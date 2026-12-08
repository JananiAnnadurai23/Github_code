class Details{
    constructor(page) {
        this.page = page;
        this.firstName = '[id="first-name"]';
        this.lastName = '[id="last-name"]';
        this.postalCode = '[id="postal-code"]';
        this.continuebtn = '[id="continue"]';
    }
    async enteringFirstName(name) {
        await this.page.locator(this.firstName).fill(name);
    }
    async enteringLastName(lastname) {
        await this.page.locator(this.lastName).fill(lastname);
    }
    async entringPostalCode(code){
        await this.page.locator(this.postalCode).fill(code);
    }
    async clickingcontinuebtn(){
        await this.page.locator(this.continuebtn).click()
    }
}
export default Details