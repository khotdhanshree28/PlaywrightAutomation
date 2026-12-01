/*import{test,expect} from '@playwright/test'
import { HomePage } from '../pageobject/HomePage'
import { RegistrationPage } from '../pageobject/RegistrationPage'

test('registerUser',async({page})=>
{
        const homepage=new HomePage(page)
         await homepage.goTo()
         await homepage.clickOnRegisterLink()

         const registerpage=new RegistrationPage(page)
          await registerpage.registerUser(
                 'satya','bind','saket','newDelhi',
                 'Delhi','110011','987654321',
                 '111222','js12','asdf'
                  )
   //  await page.waitForTimeout(2000)
         await registerpage.RegisterButtonClick()
})*/

import {test,expect} from '@playwright/test'
 import { POManager } from '../pageobject/POManager'
 test('register',async({page})=>
{
      const pomanager=new POManager(page)

       const homepage= pomanager.getHomePage()
          await homepage.goTo()
          await homepage.clickOnRegisterLink()

          const registerpage= pomanager.getRegistrationPage()
       await registerpage.registerUser(
                 'satya','bind','saket','newDelhi',
                 'Delhi','110011','987654321',
                 '111222','js14','asdf'
                  )
   //  await page.waitForTimeout(2000)
         await registerpage.RegisterButtonClick()
      await expect(page).toHaveURL('https://parabank.parasoft.com/parabank/register.htm')
})