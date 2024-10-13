FIT2095 Assignment 3
Student Name: Mahathir M Lutfullah

The repo is set up to only work in my VM. To run on the local machine, you have to change the constants in models directory.

Steps to run on VM:
1. run 'npm install'
2. run 'ng build'
3. run 'node app.js'

Possible issues and solutions: 

1. Google API may need to be refreshed, insert the directory for google-service-account
Add other API using export GOOGLE_APPLICATION_CREDENTIALS="..." 
2. PWA is not available on VM, however it works on localhost. 
If any issues arise, please run the command "ng add @angular/pwa" and it will work. I have already ran this command and used the PWA on localhost, but have found it to be inconsistent times after using the VM.


