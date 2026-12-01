
 import { POManager } from '../pageobject/POManager'
 import { customtest as test,expect } from '../fixture/testfixture'

 test('login test case',async ({page,testdataForregistration})=>
{
       const pomanager= new POManager(page)
       const homepage=pomanager.getHomePage()
       await homepage.goTo()
       const loginpage=pomanager.getLoginPage()
       await loginpage.loginToApplication
       (testdataForregistration.username,testdataForregistration.password)

     await loginpage.clickOnloginButton()
       await page.waitForTimeout(2000)
})