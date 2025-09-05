package org.base;

import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.text.SimpleDateFormat;
import java.util.Date;

import org.apache.commons.io.FileUtils;
import org.apache.poi.ss.usermodel.Cell;
import org.apache.poi.ss.usermodel.DateUtil;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.ss.usermodel.Workbook;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.apache.xmlbeans.impl.xb.xsdschema.Public;
import org.openqa.selenium.JavascriptExecutor;
import org.openqa.selenium.OutputType;
import org.openqa.selenium.TakesScreenshot;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.interactions.Actions;
import org.openqa.selenium.support.PageFactory;

import io.github.bonigarcia.wdm.WebDriverManager;

public class baseclass {

	public static WebDriver driver;
	
	public static void launchBrowser() {
		WebDriverManager.chromedriver().setup();
		driver = new ChromeDriver();
	}
	
	public static void windowMaximize() {
		driver.manage().window().maximize();
	}
	
	public static void LaunchUrl(String url) {
		driver.get(url);
	}
	
	public static void pageTitle() {
		String title = driver.getTitle();
		System.out.println(title);
	}
	
	public static String pageTitle1() {
		String title = driver.getTitle();
		return title;
	}
	
	public static String pageUrl1() {
		String Url = driver.getCurrentUrl();
		return Url;
	}
	
	public static void pageUrl() {
		String Url = driver.getCurrentUrl();
		System.out.println(Url);
	}
	
	public static void passText(String txt, WebElement ele) {
		ele.sendKeys(txt);
	}
	
	public static void closeEntireBrowser() {
		driver.quit();
	}
	
	public static void clickBtn(WebElement ele) {
		ele.click();
	}
	
	public static void screenShot(String imgName) throws IOException {
		TakesScreenshot ts = (TakesScreenshot)driver;
		File image = ts.getScreenshotAs(OutputType.FILE);
		File f = new File("location + imgName.png");
		FileUtils.copyFile(image, f);
	}
	
	public static Actions a; 
		public static void moveTheCursor(WebElement targetWebElement) {
			a = new Actions(driver);
			a.moveToElement(targetWebElement).perform();
		}
	
		public static void dragDrop(WebElement dragWebElement, WebElement dropElement) {
			a = new Actions(driver);
			a.dragAndDrop(dragWebElement, dropElement).perform();
		}
		
		public static JavascriptExecutor js; 
		public static void Scrollthepage(WebElement tarWebEle) {
			js = (JavascriptExecutor)driver;
			js.executeScript("arguments[0].scrollIntoView(true)", tarWebEle);
		}
		
		public static void Scroll(WebElement element) {
			js = (JavascriptExecutor)driver;
			js.executeScript("arguments[0].scrollIntoView(false)", element);
		}
		
		public static void excelRead(String sheetName, int cellNum) throws IOException {
			File f = new File("excelLocation.xlsx");
			FileInputStream fis = new FileInputStream(f);
			Workbook wb = new XSSFWorkbook(fis);
			Sheet mysheet = wb.getSheet("Data");
			Row r = mysheet.getRow(cellNum);
			Cell c = r.getCell(cellNum);
			int cellType = c.getCellType();
			
			String value = " ";
			if (cellType==1) {
				String value2 = c.getStringCellValue();
			}
			else if (DateUtil.isCellDateFormatted(c)) {
				Date did = c.getDateCellValue();
				SimpleDateFormat s = new SimpleDateFormat(value);
				String value1 = s.format(did);
			}
			else {
				double d = c.getNumericCellValue();
				long l = (long) d;
				String of = String.valueOf(l);
			}
		}
		public static void createNewExcelFile(int rowNum, int cellNum, String newData) throws IOException {
			File f = new File("C:\\Users\\ASUS\\eclipse-workspacenew\\mavenchallenges\\Excel\\NewData.xlsx");
			Workbook w = new XSSFWorkbook();
			Sheet newSheet = w.createSheet("Datas");
			Row newRow = newSheet.createRow(rowNum);
			Cell newCell = newRow.createCell(cellNum);
			newCell.setCellValue(newData);
			FileOutputStream fos = new FileOutputStream(f);
			w.write(fos);
		}

		public static void createCell(int rowNum, int cellNum, String newData) throws IOException {
			File f = new File("C:\\Users\\ASUS\\eclipse-workspacenew\\mavenchallenges\\Excel\\NewData.xlsx");
			FileInputStream fis = new FileInputStream(f);
			Workbook w = new XSSFWorkbook(fis);
			Sheet s = w.getSheet("Datas");
			Row r = s.getRow(rowNum);
			Cell c = r.createCell(cellNum);
			c.setCellValue(newData);
			FileOutputStream fos = new FileOutputStream(f);
			w.write(fos);
		}

		public static void createRow(int creRow, int creCell, String newData) throws IOException {
			File f = new File("C:\\Users\\ASUS\\eclipse-workspacenew\\mavenchallenges\\Excel\\NewData.xlsx");
			FileInputStream fis = new FileInputStream(f);
			Workbook wb = new XSSFWorkbook(fis);
			Sheet s = wb.getSheet("Datas");
			Row r = s.createRow(creRow);
			Cell c = r.createCell(creCell);
			c.setCellValue(newData);
			FileOutputStream fos = new FileOutputStream(f);
			wb.write(fos);
		}

		public static void updateDataToParticularCell(int getTheRow, int getTheCell, String exisitingData,
				String writeNewData) throws IOException {
			File f = new File("C:\\Users\\ASUS\\eclipse-workspacenew\\mavenchallenges\\Excel\\NewData.xlsx");
			FileInputStream fis = new FileInputStream(f);
			Workbook wb = new XSSFWorkbook(fis);
			Sheet s = wb.getSheet("Datas");
			Row r = s.getRow(getTheRow);
			Cell cell = r.getCell(getTheCell);
			// Cell c = r.getCell(getTheCell);
			String str = cell.getStringCellValue();
			if (str.equals(exisitingData)) {
				cell.setCellValue(writeNewData);
			}
			FileOutputStream fos = new FileOutputStream(f);
			wb.write(fos);
		}

}
