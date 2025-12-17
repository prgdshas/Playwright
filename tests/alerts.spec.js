const{test,expect}=require('@playwright/test')

test.skip('Alert Handling - Simple',async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/");
    page.on('dialog',async dialog=>{
        expect(dialog.type()).toContain('alert');
        expect(dialog.message()).toContain('I am an alert box!');
        await dialog.accept();
    });
    await page.click("//button[@id='alertBtn']");
});

test.skip('Alert with confirmation box',async ({page})=>{
    
    await page.goto("https://testautomationpractice.blogspot.com/");
    page.on('dialog',async dialog=>{
        expect(dialog.type()).toContain('confirm');
        expect(dialog.message()).toContain("Press a button!");
        await page.waitForTimeout(2000);
        await dialog.accept();
        await dialog.dismiss();
        await expect(page.locator("//p[@id='demo']")).toHaveText("You pressed OK!");
        await expect(page.locator("//p[@id='demo']")).toHaveText("You pressed Cancel!");
        
    });
    await page.click("//button[@id='confirmBtn']");
    await page.waitForTimeout(3000);
    
});

test('Prompt Alert', async ({page})=>{    
    await page.goto("https://testautomationpractice.blogspot.com/");
    page.on('dialog',async dialog=>{
            expect(dialog.type()).toContain('prompt');
            expect(dialog.message()).toContain('Please enter your name:');
            expect(dialog.defaultValue()).toContain('Harry Potter');
            //await dialog.accept('Deesh');
            await dialog.dismiss();
    });
    await page.click("//button[@id='promptBtn']");
    //expect(page.locator("//p[@id='demo']")).toHaveText('Hello Deesh! How are you today?');
    expect(page.locator("//p[@id='demo']")).toHaveText('User cancelled the prompt.');
    await page.waitForTimeout(3000);
});