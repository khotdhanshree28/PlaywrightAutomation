 export  class LoginPage
  {
     constructor(page)
     {
         this.page=page
         this.UserName=page.locator("//input[@name='username']")
         this.Password=page.locator("//input[@name='password']")
         this.loginButton=page.locator("//input[@value='Log In']")

     }
     
     async  loginToApplication(username,password)
     {
          await this.UserName.fill(username)
          await this.Password.fill(password)
         
     }
 async clickOnloginButton()
 {
     await this.loginButton.click()
 }
  }