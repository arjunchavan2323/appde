import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'appde';
  user='Lorem ipsum dolor sit amet.'

  product='ipsum dolor sit amet'

  productArray:Array<string>=["html", "css", "js", "angular", "bootstrap", "java"]

  skill:Array<string>=["angular", "node", "redx"]

   skill1: Array<string> = ["angular", "node", "redux"];

   flags: Array<boolean> = [true, false, true];
    numbers: Array<number> = [10, 20, 30, 40];

   skills: Array<string> = ["angular", "node", "redux"];
    techStack: Array<string> = ["angular", "node", "redux"];
      frontend:Array<string>= ["angular", "react"];
      backend:Array<string>= ["node", "express"]
      expertise:Array<string>= ["angular", "node", "redux"]
        tools:Array<string>=["git", "docker"]
        frontendSkills:Array<string>= ["angular", "react"]
        backendSkills:Array<string>= ["node", "express"]
         coreSkills:Array<string>= ["angular", "node", "redux"]
           databases:Array<string>= ["mongodb", "mysql"]
           toos: Array<string> = ["git", "docker", "node", "express"]
            arr5: Array<string> = ["MongoDB", "MySQL"];
             arr7: Array<string>= ["Bootstrap", "Tailwind"]
             arr8: Array<string>= ["Firebase", "AWS"]
              arr11: Array<string>= ["C", "C++"]
              arr1e: Array<string>= ["C", "C++", 'jks']

              python: string[] = ["Python", "Django"]
              key: string[] = ["Swift", "iOS"];
              arrt: string[] = ["Figma", "Adobe XD"]
              GraphQL: string[] = ["GraphQL", "REST"]
              fkin: string[] = ["Kotlin", "Android"]
              argsr15: string[] = ["Kotlin", "Android"]
              ardfr10: string[] = ["Jest", "Mocha"]
              ardfr10t: string[] = ["Jest", "Mocha"]
}
