
 import { POManager } from '../pageobject/POManager'
 import { customtest as test,expect } from '../fixture/testfixture'

 test.describe.parallel('tcombine',()=>
{


 test('@sanityregister',async({page,testdataForregistration})=>
{
      const pomanager=new POManager(page)

       const homepage= pomanager.getHomePage()
          await homepage.goTo()
          await homepage.clickOnRegisterLink()

          const registerpage= pomanager.getRegistrationPage()
       await registerpage.registerUser(
                 testdataForregistration.firstname,
                 testdataForregistration.lastname,
                 testdataForregistration.address,
                 testdataForregistration.city,
                 testdataForregistration.state,
                 testdataForregistration.zipcode,
                 testdataForregistration.phonenumber,
                 testdataForregistration.ssn,
                 testdataForregistration.username,
                 testdataForregistration.password,
                 testdataForregistration.confirmpassword
                  )
   //  await page.waitForTimeout(2000)
         await registerpage.RegisterButtonClick()
      await expect(page).toHaveURL('https://parabank.parasoft.com/parabank/register.htm')
})


 test('@regressionlogin test case',async ({page,testdataForregistration})=>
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

})