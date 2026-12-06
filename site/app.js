(() => {
  const TEXTS = {
    en: {
      authTagline:"YOUR MONEY, IN RHYTHM", welcomeBack:"Welcome back", createAccountTitle:"Create your account", authSigninHelp:"Sign in to pick up where you left off.", authSignupHelp:"Start tracking your money with a free account.", signIn:"Sign in", createAccount:"Create account", switchToSignIn:"Already have an account? Sign in", authFootnote:"Your data is private to your account and syncs across your devices.", emailAddress:"Email address", password:"Password", passwordPlaceholder:"At least 8 characters", confirmPassword:"Confirm password", forgotPassword:"Forgot password?", language:"Language", transactions:"Transactions", statistics:"Statistics", categories:"Categories", savingsGoals:"Savings goals", privateToAccount:"Private to your account", importBackup:"Import local backup", personalFinance:"PERSONAL FINANCE", signOut:"Sign out", addTransaction:"Add a transaction", transactionHelp:"Keep your income and spending up to date.", date:"Date", type:"Type", expense:"Expense", income:"Income", category:"Category", amount:"Amount", note:"Note", optionalNote:"Optional note", takePhoto:"Take photo", chooseFile:"Choose file", noFile:"No file selected", scanText:"Scan text", currentBalance:"Current balance", allTime:"All time", incomeThisMonth:"Income this month", expensesThisMonth:"Expenses this month", calendarMonth:"This calendar month", recentTransactions:"Recent transactions", latestActivity:"Your latest activity across devices.", receipt:"Receipt", noTransactions:"No transactions yet", addFirstTransaction:"Add your first transaction above to start tracking your money.", balancePeriodEnd:"Balance at period end", selectedPeriod:"Selected period", balanceOverTime:"Balance over time", dailyBalance:"Daily balance based on your transactions.", last7Days:"Last 7 days", last30Days:"Last 30 days", last3Months:"Last 3 months", last6Months:"Last 6 months", lastYear:"Last year", customRange:"Custom range", balanceChart:"Balance chart", netChange:"Net change this period", expenses:"Expenses", yourCategories:"Your categories", categoriesHelp:"Use categories to understand where your money goes.", newCategory:"New category", categoryPlaceholder:"e.g. Travel", addCategory:"Add category", goalName:"Goal name", goalPlaceholder:"e.g. A summer trip", targetAmount:"Target amount", createGoal:"Create goal", goalsHelp:"Make progress toward things that matter to you.", noGoals:"No savings goals yet", createGoalHelp:"Create a goal and track your progress over time.", chooseNewPassword:"Choose a new password", passwordLength:"Use at least 8 characters.", newPassword:"New password", confirmNewPassword:"Confirm new password", updatePassword:"Update password", account:"Account", couldNotLoad:"Could not load your data.", kindIncome:"Income", kindExpense:"Expense", open:"Open", unavailable:"Unavailable", deleteTransaction:"Delete transaction", deleteCategory:"Delete category", noCategories:"No categories yet.", transactionCount:"{count} transactions", addSavings:"Add savings", deleteGoal:"Delete goal", savedOf:"{saved} saved of {target}", progressComplete:"{pct}% complete", toGo:"{amount} to go", periodNet:"Net change this period", signupMismatch:"Passwords do not match.", confirmAccount:"Check your email to confirm your account, then sign in.", accountCreated:"Account created. Your data will sync across devices.", signinFailed:"Could not complete sign in.", noFileSelected:"No file selected", transactionAdded:"Transaction added.", saveTransactionFailed:"Could not save the transaction.", categoryAdded:"Category added.", goalCreated:"Savings goal created.", addSavingsPrompt:"How much would you like to add to “{name}”? Use a negative amount to withdraw.", validNonzero:"Enter a valid non-zero amount.", deleteTransactionConfirm:"Delete this transaction?", deleteCategoryConfirm:"Delete “{name}”? Existing transactions will keep this category name.", deleteGoalConfirm:"Delete this savings goal?", transactionDeleted:"Transaction deleted.", categoryDeleted:"Category deleted.", goalDeleted:"Goal deleted.", importSummary:"Imported {transactions} transactions, {goals} goals, and {categories} categories.", importFailed:"Could not import this backup.", receiptRequired:"Choose or take a receipt photo first.", pdfOcr:"OCR works with receipt images. You can still attach the PDF.", ocrLoadFailed:"Receipt scanning could not load. Check your internet connection.", scanning:"Scanning…", scannedCheck:"Text scanned. Check the receipt and enter the amount.", scannedReview:"Receipt scanned. Review the date and amount.", scanFailed:"Could not scan this receipt.", passwordsMismatch:"Passwords do not match.", passwordUpdated:"Password updated.", enterEmail:"Enter your email address first.", resetSent:"Password reset instructions sent. Check your email.", receiptPhotoSelected:"Receipt photo selected", setupWarning:"Supabase is not configured yet. Follow WEB_SETUP.md and add your project URL and publishable key to site/config.js."
    },
    fi: {
      authTagline:"RAHASI OIKEASSA TAHDISSA", welcomeBack:"Tervetuloa takaisin", createAccountTitle:"Luo tilisi", authSigninHelp:"Kirjaudu sisään jatkaaksesi.", authSignupHelp:"Aloita rahankäytön seuranta ilmaisella tilillä.", signIn:"Kirjaudu sisään", createAccount:"Luo tili", switchToSignIn:"Onko sinulla jo tili? Kirjaudu sisään", authFootnote:"Tietosi ovat yksityisiä ja synkronoituvat laitteidesi välillä.", emailAddress:"Sähköpostiosoite", password:"Salasana", passwordPlaceholder:"Vähintään 8 merkkiä", confirmPassword:"Vahvista salasana", forgotPassword:"Unohditko salasanan?", language:"Kieli", transactions:"Tapahtumat", statistics:"Tilastot", categories:"Luokat", savingsGoals:"Säästötavoitteet", privateToAccount:"Vain sinun tililläsi", importBackup:"Tuo paikallinen varmuuskopio", personalFinance:"HENKILÖKOHTAINEN TALOUS", signOut:"Kirjaudu ulos", addTransaction:"Lisää tapahtuma", transactionHelp:"Pidä tulot ja menot ajan tasalla.", date:"Päivämäärä", type:"Tyyppi", expense:"Meno", income:"Tulo", category:"Luokka", amount:"Summa", note:"Muistiinpano", optionalNote:"Valinnainen muistiinpano", takePhoto:"Ota kuva", chooseFile:"Valitse tiedosto", noFile:"Ei tiedostoa valittuna", scanText:"Tunnista teksti", currentBalance:"Nykyinen saldo", allTime:"Kaikki ajat", incomeThisMonth:"Tulot tässä kuussa", expensesThisMonth:"Menot tässä kuussa", calendarMonth:"Tämä kalenterikuukausi", recentTransactions:"Viimeisimmät tapahtumat", latestActivity:"Viimeisimmät tapahtumasi kaikilla laitteilla.", receipt:"Kuitti", noTransactions:"Ei vielä tapahtumia", addFirstTransaction:"Aloita lisäämällä ensimmäinen tapahtumasi yllä.", balancePeriodEnd:"Saldo kauden lopussa", selectedPeriod:"Valittu ajanjakso", balanceOverTime:"Saldo ajan mittaan", dailyBalance:"Päivittäinen saldo tapahtumiesi perusteella.", last7Days:"Viimeiset 7 päivää", last30Days:"Viimeiset 30 päivää", last3Months:"Viimeiset 3 kuukautta", last6Months:"Viimeiset 6 kuukautta", lastYear:"Viime vuosi", customRange:"Mukautettu ajanjakso", balanceChart:"Saldokaavio", netChange:"Nettomuutos tällä ajanjaksolla", expenses:"Menot", yourCategories:"Luokkasi", categoriesHelp:"Seuraa luokkien avulla, mihin rahasi kuluvat.", newCategory:"Uusi luokka", categoryPlaceholder:"esim. Matka", addCategory:"Lisää luokka", goalName:"Tavoitteen nimi", goalPlaceholder:"esim. Kesäloma", targetAmount:"Tavoitesumma", createGoal:"Luo tavoite", goalsHelp:"Säästä sinulle tärkeisiin asioihin.", noGoals:"Ei vielä säästötavoitteita", createGoalHelp:"Luo tavoite ja seuraa edistymistäsi.", chooseNewPassword:"Valitse uusi salasana", passwordLength:"Käytä vähintään 8 merkkiä.", newPassword:"Uusi salasana", confirmNewPassword:"Vahvista uusi salasana", updatePassword:"Päivitä salasana", account:"Tili", couldNotLoad:"Tietojen lataaminen epäonnistui.", kindIncome:"Tulo", kindExpense:"Meno", open:"Avaa", unavailable:"Ei saatavilla", deleteTransaction:"Poista tapahtuma", deleteCategory:"Poista luokka", noCategories:"Ei vielä luokkia.", transactionCount:"{count} tapahtumaa", addSavings:"Lisää säästöjä", deleteGoal:"Poista tavoite", savedOf:"{saved} säästetty / {target}", progressComplete:"{pct} % valmis", toGo:"{amount} jäljellä", periodNet:"Nettomuutos tällä ajanjaksolla", signupMismatch:"Salasanat eivät täsmää.", confirmAccount:"Vahvista tilisi sähköpostiin lähetetystä viestistä ja kirjaudu sitten sisään.", accountCreated:"Tili luotu. Tietosi synkronoituvat laitteiden välillä.", signinFailed:"Sisäänkirjautuminen epäonnistui.", noFileSelected:"Tiedostoa ei ole valittu", transactionAdded:"Tapahtuma lisätty.", saveTransactionFailed:"Tapahtuman tallentaminen epäonnistui.", categoryAdded:"Luokka lisätty.", goalCreated:"Säästötavoite luotu.", addSavingsPrompt:"Kuinka paljon haluat lisätä kohteeseen ”{name}”? Nostaaksesi summaa käytä negatiivista lukua.", validNonzero:"Anna kelvollinen nollasta poikkeava summa.", deleteTransactionConfirm:"Poistetaanko tämä tapahtuma?", deleteCategoryConfirm:"Poistetaanko ”{name}”? Aiempiin tapahtumiin jää luokan nimi.", deleteGoalConfirm:"Poistetaanko tämä säästötavoite?", transactionDeleted:"Tapahtuma poistettu.", categoryDeleted:"Luokka poistettu.", goalDeleted:"Tavoite poistettu.", importSummary:"Tuotiin {transactions} tapahtumaa, {goals} tavoitetta ja {categories} luokkaa.", importFailed:"Varmuuskopion tuonti epäonnistui.", receiptRequired:"Valitse tai ota ensin kuva kuitista.", pdfOcr:"Tekstintunnistus toimii kuittikuvilla. Voit silti liittää PDF-tiedoston.", ocrLoadFailed:"Kuitin tunnistuksen lataaminen epäonnistui. Tarkista internetyhteys.", scanning:"Tunnistetaan…", scannedCheck:"Teksti tunnistettu. Tarkista kuitti ja syötä summa.", scannedReview:"Kuitti tunnistettu. Tarkista päivämäärä ja summa.", scanFailed:"Kuitin tunnistus epäonnistui.", passwordsMismatch:"Salasanat eivät täsmää.", passwordUpdated:"Salasana päivitetty.", enterEmail:"Anna ensin sähköpostiosoitteesi.", resetSent:"Salasanan palautusohjeet lähetettiin sähköpostiisi.", receiptPhotoSelected:"Kuittikuva valittu", setupWarning:"Supabasea ei ole vielä määritetty. Lisää projektin URL-osoite ja julkinen avain tiedostoon site/config.js WEB_SETUP.md-ohjeen mukaan."
    },
    sv: {
      authTagline:"DINA PENGAR I RÄTT TAKT", welcomeBack:"Välkommen tillbaka", createAccountTitle:"Skapa ditt konto", authSigninHelp:"Logga in för att fortsätta där du slutade.", authSignupHelp:"Börja följa din ekonomi med ett kostnadsfritt konto.", signIn:"Logga in", createAccount:"Skapa konto", switchToSignIn:"Har du redan ett konto? Logga in", authFootnote:"Dina uppgifter är privata och synkroniseras mellan dina enheter.", emailAddress:"E-postadress", password:"Lösenord", passwordPlaceholder:"Minst 8 tecken", confirmPassword:"Bekräfta lösenord", forgotPassword:"Glömt lösenordet?", language:"Språk", transactions:"Transaktioner", statistics:"Statistik", categories:"Kategorier", savingsGoals:"Sparmål", privateToAccount:"Privat för ditt konto", importBackup:"Importera lokal säkerhetskopia", personalFinance:"PRIVATEKONOMI", signOut:"Logga ut", addTransaction:"Lägg till transaktion", transactionHelp:"Håll dina inkomster och utgifter uppdaterade.", date:"Datum", type:"Typ", expense:"Utgift", income:"Inkomst", category:"Kategori", amount:"Belopp", note:"Anteckning", optionalNote:"Valfri anteckning", takePhoto:"Ta ett foto", chooseFile:"Välj fil", noFile:"Ingen fil vald", scanText:"Läs av text", currentBalance:"Nuvarande saldo", allTime:"Totalt", incomeThisMonth:"Inkomster denna månad", expensesThisMonth:"Utgifter denna månad", calendarMonth:"Denna kalendermånad", recentTransactions:"Senaste transaktionerna", latestActivity:"Din senaste aktivitet på alla enheter.", receipt:"Kvitto", noTransactions:"Inga transaktioner ännu", addFirstTransaction:"Lägg till din första transaktion ovan för att komma igång.", balancePeriodEnd:"Saldo vid periodens slut", selectedPeriod:"Vald period", balanceOverTime:"Saldo över tid", dailyBalance:"Dagligt saldo baserat på dina transaktioner.", last7Days:"Senaste 7 dagarna", last30Days:"Senaste 30 dagarna", last3Months:"Senaste 3 månaderna", last6Months:"Senaste 6 månaderna", lastYear:"Senaste året", customRange:"Anpassat intervall", balanceChart:"Saldograf", netChange:"Nettoförändring under perioden", expenses:"Utgifter", yourCategories:"Dina kategorier", categoriesHelp:"Använd kategorier för att se vart pengarna går.", newCategory:"Ny kategori", categoryPlaceholder:"t.ex. Resor", addCategory:"Lägg till kategori", goalName:"Målets namn", goalPlaceholder:"t.ex. Sommarresa", targetAmount:"Målbelopp", createGoal:"Skapa mål", goalsHelp:"Spara till sådant som betyder något för dig.", noGoals:"Inga sparmål ännu", createGoalHelp:"Skapa ett mål och följ dina framsteg över tid.", chooseNewPassword:"Välj ett nytt lösenord", passwordLength:"Använd minst 8 tecken.", newPassword:"Nytt lösenord", confirmNewPassword:"Bekräfta nytt lösenord", updatePassword:"Uppdatera lösenord", account:"Konto", couldNotLoad:"Det gick inte att läsa in dina uppgifter.", kindIncome:"Inkomst", kindExpense:"Utgift", open:"Öppna", unavailable:"Inte tillgänglig", deleteTransaction:"Ta bort transaktion", deleteCategory:"Ta bort kategori", noCategories:"Inga kategorier ännu.", transactionCount:"{count} transaktioner", addSavings:"Lägg till sparande", deleteGoal:"Ta bort mål", savedOf:"{saved} sparat av {target}", progressComplete:"{pct} % klart", toGo:"{amount} kvar", periodNet:"Nettoförändring under perioden", signupMismatch:"Lösenorden stämmer inte överens.", confirmAccount:"Bekräfta kontot via e-postmeddelandet och logga sedan in.", accountCreated:"Kontot har skapats. Dina uppgifter synkroniseras mellan enheter.", signinFailed:"Det gick inte att logga in.", noFileSelected:"Ingen fil vald", transactionAdded:"Transaktionen har lagts till.", saveTransactionFailed:"Det gick inte att spara transaktionen.", categoryAdded:"Kategorin har lagts till.", goalCreated:"Sparmålet har skapats.", addSavingsPrompt:"Hur mycket vill du lägga till för ”{name}”? Ange ett negativt belopp för att ta ut pengar.", validNonzero:"Ange ett giltigt belopp som inte är noll.", deleteTransactionConfirm:"Ta bort den här transaktionen?", deleteCategoryConfirm:"Ta bort ”{name}”? Befintliga transaktioner behåller kategorinamnet.", deleteGoalConfirm:"Ta bort det här sparmålet?", transactionDeleted:"Transaktionen har tagits bort.", categoryDeleted:"Kategorin har tagits bort.", goalDeleted:"Målet har tagits bort.", importSummary:"Importerade {transactions} transaktioner, {goals} mål och {categories} kategorier.", importFailed:"Det gick inte att importera säkerhetskopian.", receiptRequired:"Välj eller ta först ett foto av kvittot.", pdfOcr:"Textigenkänning fungerar med kvittobilder. Du kan ändå bifoga PDF-filen.", ocrLoadFailed:"Det gick inte att läsa in kvittoskanningen. Kontrollera internetanslutningen.", scanning:"Skannar…", scannedCheck:"Texten har lästs av. Kontrollera kvittot och ange beloppet.", scannedReview:"Kvittot har skannats. Kontrollera datum och belopp.", scanFailed:"Det gick inte att skanna kvittot.", passwordsMismatch:"Lösenorden stämmer inte överens.", passwordUpdated:"Lösenordet har uppdaterats.", enterEmail:"Ange din e-postadress först.", resetSent:"Instruktioner för återställning har skickats till din e-post.", receiptPhotoSelected:"Kvittofoto valt", setupWarning:"Supabase är inte konfigurerat ännu. Följ WEB_SETUP.md och lägg till projektets URL och publicerbara nyckel i site/config.js."
    }
  };
  Object.assign(TEXTS.en, { deleteCategory: "Delete category" });
  Object.assign(TEXTS.fi, { deleteCategory: "Poista luokka" });
  Object.assign(TEXTS.sv, { deleteCategory: "Ta bort kategori" });
  Object.assign(TEXTS.en, { categoryGroceries:"Groceries", categoryTransport:"Transport", categoryHousing:"Housing", categoryDining:"Dining", categoryHealth:"Health", categoryEntertainment:"Entertainment", categoryClothing:"Clothing", categorySubscriptions:"Subscriptions", categorySalary:"Salary", categoryOther:"Other", oneTransaction:"{count} transaction", mainNavigation:"Main navigation", invalidCredentials:"Email or password is incorrect.", invalidEmail:"Enter a valid email address.", emailUnconfirmed:"Confirm your email address before signing in.", emailRegistered:"An account with this email already exists.", weakPassword:"Choose a password with at least 8 characters.", networkError:"Could not connect. Check your internet connection and try again.", authFailed:"Could not complete the request.", categorySaveFailed:"Could not save this category.", goalSaveFailed:"Could not save this savings goal.", goalUpdateFailed:"Could not update this savings goal.", deleteFailed:"Could not delete this item.", invalidBackup:"This file is not a supported local backup." });
  Object.assign(TEXTS.fi, { categoryGroceries:"Ruokaostokset", categoryTransport:"Liikenne", categoryHousing:"Asuminen", categoryDining:"Ravintolat", categoryHealth:"Terveys", categoryEntertainment:"Viihde", categoryClothing:"Vaatteet", categorySubscriptions:"Tilaukset", categorySalary:"Palkka", categoryOther:"Muut", oneTransaction:"{count} tapahtuma", mainNavigation:"Päävalikko", invalidCredentials:"Sähköposti tai salasana on väärä.", invalidEmail:"Anna kelvollinen sähköpostiosoite.", emailUnconfirmed:"Vahvista sähköpostiosoitteesi ennen sisäänkirjautumista.", emailRegistered:"Tällä sähköpostiosoitteella on jo tili.", weakPassword:"Valitse vähintään 8 merkkiä pitkä salasana.", networkError:"Yhteyttä ei saatu. Tarkista internetyhteys ja yritä uudelleen.", authFailed:"Pyyntöä ei voitu käsitellä.", categorySaveFailed:"Luokan tallentaminen epäonnistui.", goalSaveFailed:"Säästötavoitteen tallentaminen epäonnistui.", goalUpdateFailed:"Säästötavoitteen päivittäminen epäonnistui.", deleteFailed:"Kohteen poistaminen epäonnistui.", invalidBackup:"Tiedosto ei ole tuettu paikallinen varmuuskopio." });
  Object.assign(TEXTS.sv, { categoryGroceries:"Matvaror", categoryTransport:"Transport", categoryHousing:"Boende", categoryDining:"Restaurang", categoryHealth:"Hälsa", categoryEntertainment:"Nöjen", categoryClothing:"Kläder", categorySubscriptions:"Abonnemang", categorySalary:"Lön", categoryOther:"Övrigt", oneTransaction:"{count} transaktion", mainNavigation:"Huvudmeny", invalidCredentials:"E-postadressen eller lösenordet är fel.", invalidEmail:"Ange en giltig e-postadress.", emailUnconfirmed:"Bekräfta din e-postadress innan du loggar in.", emailRegistered:"Det finns redan ett konto med den här e-postadressen.", weakPassword:"Välj ett lösenord med minst 8 tecken.", networkError:"Det gick inte att ansluta. Kontrollera internetanslutningen och försök igen.", authFailed:"Det gick inte att genomföra begäran.", categorySaveFailed:"Det gick inte att spara kategorin.", goalSaveFailed:"Det gick inte att spara sparmålet.", goalUpdateFailed:"Det gick inte att uppdatera sparmålet.", deleteFailed:"Det gick inte att ta bort objektet.", invalidBackup:"Filen är inte en lokal säkerhetskopia som stöds." });
  Object.assign(TEXTS.en, { authTagline:"Your money, in rhythm", personalFinance:"Personal finance", settings:"Settings", settingsHelp:"Manage your account and preferences.", appearance:"Appearance", theme:"Theme", lightTheme:"Light", darkTheme:"Dark", openMenu:"Open menu", closeMenu:"Close menu" });
  Object.assign(TEXTS.fi, { authTagline:"Rahasi omassa tahdissaan", personalFinance:"Henkilökohtainen talous", settings:"Asetukset", settingsHelp:"Hallinnoi tiliäsi ja asetuksiasi.", appearance:"Ulkoasu", theme:"Teema", lightTheme:"Vaalea", darkTheme:"Tumma", openMenu:"Avaa valikko", closeMenu:"Sulje valikko" });
  Object.assign(TEXTS.sv, { authTagline:"Dina pengar i din takt", personalFinance:"Privatekonomi", settings:"Inställningar", settingsHelp:"Hantera ditt konto och dina inställningar.", appearance:"Utseende", theme:"Tema", lightTheme:"Ljust", darkTheme:"Mörkt", openMenu:"Öppna menyn", closeMenu:"Stäng menyn" });
  Object.assign(TEXTS.en, { transactions:"Transactions", recentTransactions:"Recent transactions", addTransactionManual:"Add a transaction manually", scanReceipt:"Scan a receipt", whenDidItHappen:"When did it happen?", howMuch:"How much was it?", whatWasItFor:"What was it for?", howDidYouPay:"How did you pay?", anythingToAdd:"Anything else?", payByCard:"Card", payByCash:"Cash", paymentMethod:"Payment", paymentUnknown:"Not specified", stepOf:"Step {step} of {total}", next:"Continue", back:"Back", saveTransaction:"Save transaction", closeDialog:"Close dialog", categoryTransactions:"Category transactions", noCategoryTransactions:"No transactions in this category yet.", today:"Today", chartBalance:"Balance", paymentColumnMissing:"Payment type saved with this transaction." });
  Object.assign(TEXTS.fi, { transactions:"Transaktiot", recentTransactions:"Viimeisimmät transaktiot", noTransactions:"Ei vielä transaktioita", addFirstTransaction:"Lisää ensimmäinen transaktio aloittaaksesi rahankäytön seurannan.", transactionCount:"{count} transaktiota", oneTransaction:"{count} transaktio", transactionAdded:"Transaktio lisätty.", transactionDeleted:"Transaktio poistettu.", saveTransactionFailed:"Transaktion tallentaminen epäonnistui.", addTransactionManual:"Lisää transaktio käsin", scanReceipt:"Skannaa kuitti", whenDidItHappen:"Milloin maksoit?", howMuch:"Kuinka paljon maksoit?", whatWasItFor:"Mihin ostos liittyi?", howDidYouPay:"Miten maksoit?", anythingToAdd:"Haluatko lisätä muistiinpanon?", payByCard:"Kortilla", payByCash:"Käteisellä", paymentMethod:"Maksutapa", paymentUnknown:"Ei ilmoitettu", stepOf:"Vaihe {step}/{total}", next:"Jatka", back:"Takaisin", saveTransaction:"Tallenna transaktio", closeDialog:"Sulje ikkuna", categoryTransactions:"Luokan transaktiot", noCategoryTransactions:"Tässä luokassa ei vielä ole transaktioita.", today:"Tänään", chartBalance:"Saldo", paymentColumnMissing:"Maksutapa tallennettiin transaktion yhteyteen." });
  Object.assign(TEXTS.sv, { transactions:"Transaktioner", recentTransactions:"Senaste transaktionerna", addTransactionManual:"Lägg till transaktion manuellt", scanReceipt:"Skanna kvitto", whenDidItHappen:"När hände det?", howMuch:"Hur mycket var det?", whatWasItFor:"Vad gällde köpet?", howDidYouPay:"Hur betalade du?", anythingToAdd:"Vill du lägga till en anteckning?", payByCard:"Kort", payByCash:"Kontant", paymentMethod:"Betalsätt", paymentUnknown:"Ej angivet", stepOf:"Steg {step} av {total}", next:"Fortsätt", back:"Tillbaka", saveTransaction:"Spara transaktion", closeDialog:"Stäng dialogrutan", categoryTransactions:"Transaktioner i kategorin", noCategoryTransactions:"Det finns inga transaktioner i den här kategorin ännu.", today:"I dag", chartBalance:"Saldo", paymentColumnMissing:"Betalsättet sparades tillsammans med transaktionen." });
  Object.assign(TEXTS.en, { merchant:"Store / payee", whereBought:"Where did you shop?", merchantPlaceholder:"e.g. K-Market", profile:"Profile", displayName:"Display name", changePhoto:"Choose photo", removePhoto:"Remove photo", saveProfile:"Save profile", photoHint:"JPG, PNG or WebP, up to 5 MB.", profileSaved:"Profile saved.", profileSaveFailed:"Could not save your profile.", photoTooLarge:"Choose an image smaller than 5 MB.", photoTypeInvalid:"Choose a JPG, PNG or WebP image.", avatarRemoved:"Profile photo removed.", sendPasswordLink:"Send password reset link", accountSecurityHelp:"Manage your sign-in and password.", resetSent:"Password reset instructions sent. Check your email.", policies:"Policies", policiesHelp:"Read how your data is handled and the rules for using Raharytmi.", privacyPolicy:"Privacy policy", termsOfUse:"Terms of use", merchantColumnMissing:"Store saved with this transaction." });
  Object.assign(TEXTS.fi, { merchant:"Kauppa tai maksun saaja", whereBought:"Missä asioit?", merchantPlaceholder:"esim. K-Market", profile:"Profiili", displayName:"Näyttönimi", changePhoto:"Valitse kuva", removePhoto:"Poista kuva", saveProfile:"Tallenna profiili", photoHint:"JPG, PNG tai WebP, enintään 5 Mt.", profileSaved:"Profiili tallennettu.", profileSaveFailed:"Profiilin tallentaminen epäonnistui.", photoTooLarge:"Valitse alle 5 Mt:n kuva.", photoTypeInvalid:"Valitse JPG-, PNG- tai WebP-kuva.", avatarRemoved:"Profiilikuva poistettu.", sendPasswordLink:"Lähetä salasanan palautuslinkki", accountSecurityHelp:"Hallinnoi kirjautumista ja salasanaa.", resetSent:"Salasanan palautusohjeet lähetettiin sähköpostiisi.", policies:"Käyttöehdot ja tietosuoja", policiesHelp:"Lue tietojesi käsittelystä ja Raharytmin käyttöehdoista.", privacyPolicy:"Tietosuojaseloste", termsOfUse:"Käyttöehdot", merchantColumnMissing:"Kauppa tallennettiin tapahtuman yhteyteen." });
  Object.assign(TEXTS.sv, { merchant:"Butik eller mottagare", whereBought:"Var handlade du?", merchantPlaceholder:"t.ex. K-Market", profile:"Profil", displayName:"Visningsnamn", changePhoto:"Välj foto", removePhoto:"Ta bort foto", saveProfile:"Spara profil", photoHint:"JPG, PNG eller WebP, högst 5 MB.", profileSaved:"Profilen har sparats.", profileSaveFailed:"Det gick inte att spara profilen.", photoTooLarge:"Välj en bild som är mindre än 5 MB.", photoTypeInvalid:"Välj en JPG-, PNG- eller WebP-bild.", avatarRemoved:"Profilbilden har tagits bort.", sendPasswordLink:"Skicka länk för lösenordsåterställning", accountSecurityHelp:"Hantera inloggning och lösenord.", resetSent:"Instruktioner för återställning har skickats till din e-post.", policies:"Policyer", policiesHelp:"Läs om hur dina uppgifter hanteras och reglerna för Raharytmi.", privacyPolicy:"Integritetspolicy", termsOfUse:"Användarvillkor", merchantColumnMissing:"Butiken sparades tillsammans med transaktionen." });
  Object.assign(TEXTS.en, { profileStorageSetup:"Run the latest Supabase migration to enable profile photos." });
  Object.assign(TEXTS.fi, { profileStorageSetup:"Ota profiilikuvat käyttöön suorittamalla Supabasen uusin migraatio." });
  Object.assign(TEXTS.sv, { profileStorageSetup:"Kör den senaste Supabase-migreringen för att aktivera profilbilder." });
  Object.assign(TEXTS.en, { removePhotoConfirm:"Remove your profile photo? This also deletes its stored image." });
  Object.assign(TEXTS.fi, { removePhotoConfirm:"Poistetaanko profiilikuva? Myös tallennettu kuvatiedosto poistetaan." });
  Object.assign(TEXTS.sv, { removePhotoConfirm:"Ta bort profilbilden? Den sparade bildfilen tas också bort." });
  const LANGUAGE_KEY = "raharytmi-language";
  const THEME_KEY = "raharytmi-theme";
  const savedLanguage = localStorage.getItem(LANGUAGE_KEY);
  let language = TEXTS[savedLanguage] ? savedLanguage : (navigator.language.startsWith("fi") ? "fi" : navigator.language.startsWith("sv") ? "sv" : "en");
  let theme = localStorage.getItem(THEME_KEY) === "dark" ? "dark" : "light";
  const LOCALES = { en: "en-GB", fi: "fi-FI", sv: "sv-SE" };
  const t = (key, values = {}) => Object.entries(values).reduce((text, [name, value]) => text.replaceAll(`{${name}}`, String(value)), TEXTS[language]?.[key] || TEXTS.en[key] || key);

  const config = window.KLIPPO_CONFIG || {};
  const configReady = /^https:\/\/.+\.supabase\.co$/.test(config.supabaseUrl || "") &&
    !!config.supabaseKey && !config.supabaseKey.includes("YOUR_");
  const DEFAULT_CATEGORIES = ["Groceries", "Transport", "Housing", "Dining", "Health", "Entertainment", "Clothing", "Subscriptions", "Salary", "Other"];
  const $ = (selector) => document.querySelector(selector);
  const authView = $("#auth-view");
  const appView = $("#app-view");
  let supabaseClient = null;
  let session = null;
  let transactions = [];
  let categories = [];
  let goals = [];
  let activeTab = "transactions";
  let statsStart = null;
  let statsEnd = null;
  let selectedReceiptFile = null;
  let paymentMethodColumnAvailable = null;
  let merchantColumnAvailable = null;
  let wizardStep = 0;
  let chartPoints = [];
  let profilePhotoFile = null;
  let profilePhotoPreviewUrl = null;
  let policyView = "privacy";

  const escapeHtml = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[char]));
  const formatMoney = (value) => new Intl.NumberFormat(LOCALES[language], {
    style: "currency", currency: "EUR", minimumFractionDigits: 2, maximumFractionDigits: 2
  }).format(Number(value || 0));
  const formatDate = (value) => {
    const [year, month, day] = String(value).split("-").map(Number);
    if (!year || !month || !day) return value;
    return new Intl.DateTimeFormat(LOCALES[language], { day: "numeric", month: "short", year: "numeric" }).format(new Date(year, month - 1, day));
  };
  const CATEGORY_KEYS = { Groceries:"categoryGroceries", Transport:"categoryTransport", Housing:"categoryHousing", Dining:"categoryDining", Health:"categoryHealth", Entertainment:"categoryEntertainment", Clothing:"categoryClothing", Subscriptions:"categorySubscriptions", Salary:"categorySalary", Other:"categoryOther" };
  function displayCategoryName(name) {
    const key = CATEGORY_KEYS[name];
    if (key) return t(key);
    for (const translationKey of Object.values(CATEGORY_KEYS)) {
      if (name === TEXTS.fi[translationKey] || name === TEXTS.sv[translationKey]) return t(translationKey);
    }
    return name;
  }
  function friendlyError(error, fallbackKey) {
    const message = String(error?.message || "").toLowerCase();
    if (/bucket.*not found|storage.*not found/.test(message)) return t("profileStorageSetup");
    if (/invalid login credentials|invalid email or password/.test(message)) return t("invalidCredentials");
    if (/invalid email|email address.*invalid/.test(message)) return t("invalidEmail");
    if (/email not confirmed|email address not confirmed/.test(message)) return t("emailUnconfirmed");
    if (/already registered|user already exists|already been registered/.test(message)) return t("emailRegistered");
    if (/password.*(at least|characters|weak)|weak password/.test(message)) return t("weakPassword");
    if (/failed to fetch|network|fetch error/.test(message)) return t("networkError");
    return t(fallbackKey);
  }
  const dateToISO = (date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
  const todayISO = () => dateToISO(new Date());
  const monthStartISO = () => {
    const now = new Date();
    return dateToISO(new Date(now.getFullYear(), now.getMonth(), 1));
  };
  const userId = () => session?.user?.id;

  function applyLanguage() {
    document.documentElement.lang = language;
    document.title = `Raharytmi — ${t("personalFinance")}`;
    document.querySelectorAll("[data-i18n]").forEach((element) => { element.textContent = t(element.dataset.i18n); });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => { element.placeholder = t(element.dataset.i18nPlaceholder); });
    document.querySelectorAll("[data-i18n-aria]").forEach((element) => { element.setAttribute("aria-label", t(element.dataset.i18nAria)); });
    document.querySelectorAll("[data-i18n-title]").forEach((element) => { element.title = t(element.dataset.i18nTitle); });
    document.querySelectorAll(".language-select").forEach((select) => { select.value = language; select.setAttribute("aria-label", t("language")); });
    updateMenuLabel();
    setAuthMode(authView.dataset.mode || "signin");
    setTab(activeTab, false);
    if (session) {
      populateCategorySelect();
      renderTransactions();
      renderSummary();
      renderCategories();
      renderGoals();
      renderStatistics();
    }
  }

  function applyTheme() {
    document.documentElement.dataset.theme = theme;
    const select = $("#theme-select");
    if (select) select.value = theme;
  }

  function updateMenuLabel() {
    const button = $("#menu-toggle");
    const isOpen = matchMedia("(max-width: 760px)").matches
      ? appView.classList.contains("sidebar-open")
      : !appView.classList.contains("sidebar-collapsed");
    button.setAttribute("aria-label", t(isOpen ? "closeMenu" : "openMenu"));
    button.setAttribute("aria-expanded", String(isOpen));
    $("#sidebar-scrim").setAttribute("aria-label", t("closeMenu"));
  }

  function changeLanguage(nextLanguage) {
    if (!TEXTS[nextLanguage]) return;
    language = nextLanguage;
    localStorage.setItem(LANGUAGE_KEY, language);
    applyLanguage();
  }

  function showMessage(message, type = "success") {
    const box = $("#app-message");
    box.textContent = message;
    box.classList.remove("hidden", "error");
    if (type === "error") box.classList.add("error");
    window.clearTimeout(showMessage.timer);
    showMessage.timer = window.setTimeout(() => box.classList.add("hidden"), 6000);
  }

  function showAuthMessage(message, success = false) {
    const box = $("#auth-message");
    box.textContent = message || "";
    box.classList.toggle("success", success);
  }

  function setAuthMode(mode) {
    const registering = mode === "signup";
    $("#auth-title").textContent = registering ? t("createAccountTitle") : t("welcomeBack");
    $("#auth-description").textContent = registering ? t("authSignupHelp") : t("authSigninHelp");
    $("#auth-submit").textContent = registering ? t("createAccount") : t("signIn");
    $("#auth-toggle").textContent = registering ? t("switchToSignIn") : t("createAccount");
    $("#forgot-password").textContent = t("forgotPassword");
    $("#confirm-wrap").classList.toggle("hidden", !registering);
    $("#forgot-password").classList.toggle("hidden", registering);
    $("#auth-password").autocomplete = registering ? "new-password" : "current-password";
    $("#auth-confirm").required = registering;
    showAuthMessage("");
    authView.dataset.mode = mode;
  }

  async function renderSession(newSession) {
    session = newSession;
    if (!session) {
      appView.classList.add("hidden");
      authView.classList.remove("hidden");
      return;
    }
    authView.classList.add("hidden");
    appView.classList.remove("hidden");
    $("#settings-email").textContent = session.user.email || t("account");
    try {
      await renderProfile();
      await seedDefaultCategories();
      await refreshAll();
    } catch (error) {
      showMessage(friendlyError(error, "couldNotLoad"), "error");
    }
  }

  async function renderProfile() {
    const metadata = session?.user?.user_metadata || {};
    const name = metadata.display_name || metadata.full_name || "";
    $("#profile-name").value = name;
    const identity = name || session?.user?.email || "R";
    $("#profile-avatar-initials").textContent = identity.trim().split(/[\s@._-]+/).filter(Boolean).slice(0, 2).map((part) => part[0].toLocaleUpperCase()).join("") || "R";
    const path = metadata.avatar_path;
    $("#remove-avatar").classList.toggle("hidden", !path);
    if (!path) {
      setProfileAvatar("");
      return;
    }
    const { data, error } = await supabaseClient.storage.from("avatars").createSignedUrl(path, 60 * 60);
    if (!error) setProfileAvatar(data.signedUrl);
  }

  function setProfileAvatar(url) {
    const image = $("#profile-avatar-image");
    image.classList.toggle("hidden", !url);
    $("#profile-avatar-initials").classList.toggle("hidden", !!url);
    if (url) image.src = url;
    else image.removeAttribute("src");
  }

  async function saveProfile(event) {
    event.preventDefault();
    const file = profilePhotoFile;
    if (file && !["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      $("#profile-message").textContent = t("photoTypeInvalid");
      return;
    }
    if (file && file.size > 5 * 1024 * 1024) {
      $("#profile-message").textContent = t("photoTooLarge");
      return;
    }
    const button = $("#profile-form").querySelector("button[type=submit]");
    button.disabled = true;
    $("#profile-message").textContent = "";
    const oldPath = session.user.user_metadata?.avatar_path || null;
    let newPath = oldPath;
    try {
      if (file) {
        const extension = file.type === "image/jpeg" ? "jpg" : file.type.split("/")[1];
        newPath = `${userId()}/${crypto.randomUUID()}.${extension}`;
        const { error: uploadError } = await supabaseClient.storage.from("avatars").upload(newPath, file, {
          cacheControl: "3600", upsert: false, contentType: file.type
        });
        if (uploadError) throw uploadError;
      }
      const { data, error } = await supabaseClient.auth.updateUser({
        data: { display_name: $("#profile-name").value.trim(), avatar_path: newPath }
      });
      if (error) {
        if (file && newPath) await supabaseClient.storage.from("avatars").remove([newPath]);
        throw error;
      }
      if (data.user) session = { ...session, user: data.user };
      if (file && oldPath && oldPath !== newPath) await supabaseClient.storage.from("avatars").remove([oldPath]);
      profilePhotoFile = null;
      $("#profile-photo").value = "";
      if (profilePhotoPreviewUrl) URL.revokeObjectURL(profilePhotoPreviewUrl);
      profilePhotoPreviewUrl = null;
      await renderProfile();
      $("#profile-message").textContent = t("profileSaved");
      $("#profile-message").classList.add("success");
    } catch (error) {
      $("#profile-message").textContent = friendlyError(error, "profileSaveFailed");
      $("#profile-message").classList.remove("success");
    } finally {
      button.disabled = false;
    }
  }

  async function removeProfilePhoto() {
    if (profilePhotoFile) {
      profilePhotoFile = null;
      $("#profile-photo").value = "";
      if (profilePhotoPreviewUrl) URL.revokeObjectURL(profilePhotoPreviewUrl);
      profilePhotoPreviewUrl = null;
      await renderProfile();
      return;
    }
    const oldPath = session?.user?.user_metadata?.avatar_path;
    if (!oldPath || !window.confirm(t("removePhotoConfirm"))) return;
    const { data, error } = await supabaseClient.auth.updateUser({ data: { avatar_path: null } });
    if (error) {
      $("#profile-message").textContent = friendlyError(error, "profileSaveFailed");
      return;
    }
    if (data.user) session = { ...session, user: data.user };
    await supabaseClient.storage.from("avatars").remove([oldPath]);
    await renderProfile();
    $("#profile-message").textContent = t("avatarRemoved");
    $("#profile-message").classList.add("success");
  }

  async function seedDefaultCategories() {
    const defaults = DEFAULT_CATEGORIES.map((name) => ({ user_id: userId(), name }));
    const { error } = await supabaseClient.from("categories").upsert(defaults, {
      onConflict: "user_id,name", ignoreDuplicates: true
    });
    if (error) throw error;
  }

  async function loadRows() {
    const [txResult, categoryResult, goalResult] = await Promise.all([
      loadTransactionRows(),
      supabaseClient.from("categories").select("id,name").eq("user_id", userId()).order("name"),
      supabaseClient.from("goals").select("id,name,target,saved,created_at").eq("user_id", userId()).order("created_at", { ascending: false })
    ]);
    for (const result of [txResult, categoryResult, goalResult]) if (result.error) throw result.error;
    transactions = (txResult.data || []).map(decodeTransaction);
    categories = categoryResult.data || [];
    goals = goalResult.data || [];
  }

  async function loadTransactionRows() {
    const optionalColumns = [
      ["payment_method", () => { paymentMethodColumnAvailable = false; }],
      ["merchant", () => { merchantColumnAvailable = false; }]
    ];
    let columns = optionalColumns.filter(([name]) => (name === "payment_method" ? paymentMethodColumnAvailable : merchantColumnAvailable) !== false).map(([name]) => name);
    while (true) {
      const fields = ["id", "transaction_date", "kind", "category", "amount", "note", "receipt_path", ...columns, "created_at"].join(",");
      const result = await supabaseClient.from("transactions").select(fields)
        .eq("user_id", userId()).order("transaction_date", { ascending: false }).order("created_at", { ascending: false });
      if (!result.error) {
        if (columns.includes("payment_method")) paymentMethodColumnAvailable = true;
        if (columns.includes("merchant")) merchantColumnAvailable = true;
        return result;
      }
      const missing = optionalColumns.find(([name]) => columns.includes(name) && isMissingTransactionColumn(result.error, name));
      if (!missing) return result;
      missing[1]();
      columns = columns.filter((name) => name !== missing[0]);
    }
  }

  async function refreshAll() {
    await loadRows();
    populateCategorySelect();
    renderTransactions();
    renderSummary();
    renderCategories();
    renderGoals();
    renderStatistics();
  }

  function populateCategorySelect() {
    const select = $("#tx-category");
    const previous = select.value;
    const ordered = [...categories].sort((a, b) => displayCategoryName(a.name).localeCompare(displayCategoryName(b.name), LOCALES[language]));
    select.innerHTML = ordered.map((item) => `<option value="${escapeHtml(item.name)}">${escapeHtml(displayCategoryName(item.name))}</option>`).join("");
    if (categories.some((item) => item.name === previous)) select.value = previous;
  }

  function isMissingTransactionColumn(error, column) {
    const text = `${error?.code || ""} ${error?.message || ""} ${error?.details || ""}`.toLowerCase();
    return text.includes(column.toLowerCase()) && (/column|schema cache|does not exist|not found/.test(text) || error?.code === "42703" || error?.code === "pgrst204");
  }

  function decodeTransaction(tx) {
    let note = String(tx.note || "");
    let legacyPayment = null, legacyMerchant = "";
    let marker;
    while ((marker = note.match(/^\[\[raharytmi:(payment=(card|cash)|merchant=([^\]]*))\]\](?:\r?\n)?/i))) {
      if (marker[2]) legacyPayment = marker[2].toLowerCase() === "cash" ? "Cash" : "Card";
      if (marker[3]) {
        try { legacyMerchant = decodeURIComponent(marker[3]); } catch { legacyMerchant = marker[3]; }
      }
      note = note.slice(marker[0].length);
    }
    return { ...tx, payment_method: tx.payment_method || legacyPayment, merchant: tx.merchant || legacyMerchant, note };
  }

  function transactionTaggedNote(row, note) {
    const markers = [];
    if (paymentMethodColumnAvailable === false && row.payment_method) markers.push(`[[raharytmi:payment=${row.payment_method.toLowerCase()}]]`);
    if (merchantColumnAvailable === false && row.merchant) markers.push(`[[raharytmi:merchant=${encodeURIComponent(row.merchant)}]]`);
    return markers.length ? `${markers.join("\n")}${note ? `\n${note}` : ""}` : note;
  }

  async function insertTransaction(row) {
    const table = supabaseClient.from("transactions");
    const buildRow = () => {
      const payload = { ...row, note: transactionTaggedNote(row, row.note) };
      if (paymentMethodColumnAvailable === false) delete payload.payment_method;
      if (merchantColumnAvailable === false) delete payload.merchant;
      return payload;
    };
    let result = await table.insert(buildRow());
    for (const [column, markMissing] of [["payment_method", () => { paymentMethodColumnAvailable = false; }], ["merchant", () => { merchantColumnAvailable = false; }]]) {
      if (!result.error || !isMissingTransactionColumn(result.error, column)) continue;
      markMissing();
      result = await table.insert(buildRow());
    }
    if (!result.error) {
      if (paymentMethodColumnAvailable !== false) paymentMethodColumnAvailable = true;
      if (merchantColumnAvailable !== false) merchantColumnAvailable = true;
    }
    return result;
  }

  async function signedReceiptUrl(path) {
    const { data, error } = await supabaseClient.storage.from("receipts").createSignedUrl(path, 60 * 15);
    return error ? "" : data.signedUrl;
  }

  async function renderTransactions() {
    const body = $("#transaction-rows");
    const cards = $("#transaction-cards");
    $("#transaction-count").textContent = String(transactions.length);
    $("#transactions-empty").classList.toggle("hidden", transactions.length !== 0);
    if (!transactions.length) {
      body.innerHTML = "";
      cards.innerHTML = "";
      return;
    }
    const urls = await Promise.all(transactions.map((tx) => tx.receipt_path ? signedReceiptUrl(tx.receipt_path) : ""));
    body.innerHTML = transactions.map((tx, index) => {
      const income = tx.kind === "Income";
      const signed = urls[index];
      return `<tr>
        <td>${escapeHtml(formatDate(tx.transaction_date))}</td>
        <td><span class="kind-pill ${income ? "income" : "expense"}">${income ? t("kindIncome") : t("kindExpense")}</span></td>
        <td>${escapeHtml(displayCategoryName(tx.category))}</td>
        <td>${escapeHtml(tx.merchant || "—")}</td>
        <td><span class="payment-pill">${escapeHtml(paymentLabel(tx.payment_method))}</span></td>
        <td class="amount ${income ? "positive" : "negative"}">${income ? "+" : "−"}${formatMoney(tx.amount)}</td>
        <td>${escapeHtml(tx.note || "—")}</td>
        <td>${signed ? `<a class="receipt-link" href="${escapeHtml(signed)}" target="_blank" rel="noopener">${t("open")}</a>` : (tx.receipt_path ? t("unavailable") : "—")}</td>
        <td><button class="icon-button delete-transaction" data-id="${escapeHtml(tx.id)}" aria-label="${t("deleteTransaction")}">×</button></td>
      </tr>`;
    }).join("");
    cards.innerHTML = transactions.map((tx, index) => {
      const income = tx.kind === "Income";
      const signed = urls[index];
      return `<article class="transaction-card">
        <div class="transaction-card-top"><div><strong>${escapeHtml(displayCategoryName(tx.category))}</strong><span class="transaction-card-date">${escapeHtml(formatDate(tx.transaction_date))} · ${income ? t("kindIncome") : t("kindExpense")}</span></div><strong class="amount ${income ? "positive" : "negative"}">${income ? "+" : "−"}${formatMoney(tx.amount)}</strong></div>
        <div class="transaction-card-meta"><span class="payment-pill">${escapeHtml(paymentLabel(tx.payment_method))}</span>${signed ? `<a class="receipt-link" href="${escapeHtml(signed)}" target="_blank" rel="noopener">${t("open")}</a>` : ""}</div>
        ${tx.merchant ? `<p class="transaction-card-merchant">${escapeHtml(tx.merchant)}</p>` : ""}
        ${tx.note ? `<p class="transaction-card-note">${escapeHtml(tx.note)}</p>` : ""}
        <button class="icon-button delete-transaction transaction-card-delete" data-id="${escapeHtml(tx.id)}" aria-label="${t("deleteTransaction")}">×</button>
      </article>`;
    }).join("");
  }

  function paymentLabel(method) {
    if (method === "Card") return t("payByCard");
    if (method === "Cash") return t("payByCash");
    return t("paymentUnknown");
  }

  function showChartTooltip(index) {
    const point = chartPoints[index];
    if (!point) return;
    const canvas = $("#balance-chart");
    const tooltip = $("#chart-tooltip");
    const wrap = $(".chart-wrap");
    tooltip.innerHTML = `<span>${t("chartBalance")}</span><strong>${escapeHtml(formatMoney(point.value))}</strong><time>${escapeHtml(formatDate(point.date))}</time>`;
    tooltip.classList.remove("hidden");
    const maxLeft = Math.max(4, wrap.clientWidth - tooltip.offsetWidth - 8);
    const maxTop = Math.max(4, wrap.clientHeight - tooltip.offsetHeight - 8);
    tooltip.style.left = `${Math.max(4, Math.min(point.x + 12, maxLeft))}px`;
    tooltip.style.top = `${Math.max(4, Math.min(point.y - tooltip.offsetHeight - 10, maxTop))}px`;
    canvas.dataset.activePoint = String(index);
  }

  function hideChartTooltip() {
    $("#chart-tooltip").classList.add("hidden");
  }

  function renderSummary() {
    const currentBalance = transactions.reduce((sum, tx) => sum + (tx.kind === "Income" ? 1 : -1) * Number(tx.amount), 0);
    const monthStart = monthStartISO();
    const today = todayISO();
    const inMonth = transactions.filter((tx) => tx.transaction_date >= monthStart && tx.transaction_date <= today);
    const income = inMonth.filter((tx) => tx.kind === "Income").reduce((sum, tx) => sum + Number(tx.amount), 0);
    const expense = inMonth.filter((tx) => tx.kind === "Expense").reduce((sum, tx) => sum + Number(tx.amount), 0);
    $("#balance-value").textContent = formatMoney(currentBalance);
    $("#income-value").textContent = formatMoney(income);
    $("#expense-value").textContent = formatMoney(expense);
  }

  function renderCategories() {
    const container = $("#category-list");
    if (!categories.length) {
      container.innerHTML = `<p class="muted small-text">${t("noCategories")}</p>`;
      return;
    }
    const ordered = [...categories].sort((a, b) => displayCategoryName(a.name).localeCompare(displayCategoryName(b.name), LOCALES[language]));
    container.innerHTML = ordered.map((category) => {
      const count = transactions.filter((tx) => tx.category === category.name).length;
      const countLabel = count === 1 ? t("oneTransaction", { count }) : t("transactionCount", { count });
      return `<article class="category-card"><button class="category-open" type="button" data-category="${escapeHtml(category.name)}" aria-label="${escapeHtml(displayCategoryName(category.name))} · ${escapeHtml(countLabel)}"><span class="category-card-copy"><strong>${escapeHtml(displayCategoryName(category.name))}</strong><span class="muted small-text">${countLabel}</span></span><span class="category-open-icon" aria-hidden="true">›</span></button><button class="icon-button delete-category" data-id="${escapeHtml(category.id)}" data-name="${escapeHtml(category.name)}" aria-label="${t("deleteCategory")}">×</button></article>`;
    }).join("");
  }

  function openCategoryTransactions(categoryName) {
    const matches = transactions.filter((tx) => tx.category === categoryName);
    $("#category-dialog-title").textContent = displayCategoryName(categoryName);
    const list = $("#category-transactions-list");
    if (!matches.length) {
      list.innerHTML = `<p class="category-empty">${t("noCategoryTransactions")}</p>`;
    } else {
      list.innerHTML = matches.map((tx) => {
        const income = tx.kind === "Income";
        return `<article class="category-transaction-row"><div><strong class="${income ? "positive" : "negative"}">${income ? "+" : "−"}${formatMoney(tx.amount)}</strong><span>${escapeHtml(formatDate(tx.transaction_date))} · ${income ? t("kindIncome") : t("kindExpense")}</span>${tx.merchant ? `<span>${escapeHtml(tx.merchant)}</span>` : ""}${tx.note ? `<p>${escapeHtml(tx.note)}</p>` : ""}</div><span class="payment-pill">${escapeHtml(paymentLabel(tx.payment_method))}</span></article>`;
      }).join("");
    }
    $("#category-transactions-dialog").showModal();
  }

  function updateWizardStep(step) {
    const steps = [...document.querySelectorAll(".wizard-step")];
    wizardStep = Math.max(0, Math.min(steps.length - 1, step));
    steps.forEach((section, index) => section.classList.toggle("hidden", index !== wizardStep));
    $("#wizard-step-count").textContent = t("stepOf", { step: wizardStep + 1, total: steps.length });
    $("#wizard-progress-bar").style.width = `${((wizardStep + 1) / steps.length) * 100}%`;
    $("#tx-step-back").disabled = wizardStep === 0;
    $("#tx-step-next").classList.toggle("hidden", wizardStep === steps.length - 1);
    $("#tx-step-save").classList.toggle("hidden", wizardStep !== steps.length - 1);
    const field = steps[wizardStep].querySelector("input:not([type=radio]),select,textarea,input[type=radio]");
    if (field) requestAnimationFrame(() => field.focus({ preventScroll: true }));
  }

  function openTransactionWizard({ preserveReceipt = false } = {}) {
    const form = $("#transaction-form");
    form.reset();
    $("#tx-date").value = todayISO();
    $("#tx-kind").value = "Expense";
    $("#tx-merchant").value = "";
    if (!preserveReceipt) {
      selectedReceiptFile = null;
      $("#tx-receipt").value = "";
    }
    $("#receipt-name").textContent = selectedReceiptFile?.name || t("noFileSelected");
    $("#tx-scan-status").textContent = "";
    $("#tx-scan-status").classList.add("hidden");
    $("#transaction-dialog").showModal();
    updateWizardStep(0);
  }

  function wizardStepIsValid() {
    const section = document.querySelector(`.wizard-step[data-step="${wizardStep}"]`);
    const fields = [...section.querySelectorAll("input,select,textarea")];
    for (const field of fields) {
      if (field.checkValidity()) continue;
      field.reportValidity();
      return false;
    }
    return true;
  }

  function renderGoals() {
    const list = $("#goal-list");
    $("#goals-empty").classList.toggle("hidden", goals.length !== 0);
    list.innerHTML = goals.map((goal) => {
      const pct = Math.min(100, Math.round(Number(goal.saved) / Number(goal.target) * 100));
      return `<article class="goal-card">
        <div class="goal-top"><div><h3>${escapeHtml(goal.name)}</h3><span class="goal-values">${t("savedOf", { saved: formatMoney(goal.saved), target: formatMoney(goal.target) })}</span></div>
          <div class="goal-actions"><button class="button subtle compact add-to-goal" data-id="${escapeHtml(goal.id)}">${t("addSavings")}</button><button class="icon-button delete-goal" data-id="${escapeHtml(goal.id)}" aria-label="${t("deleteGoal")}">×</button></div></div>
        <div class="progress-track"><div class="progress-fill ${pct >= 100 ? "complete" : ""}" data-progress="${pct}" style="width:0%"></div></div><div class="progress-label"><span>${t("progressComplete", { pct })}</span><span>${t("toGo", { amount: formatMoney(Math.max(0, Number(goal.target) - Number(goal.saved)))})}</span></div>
      </article>`;
    }).join("");
    requestAnimationFrame(() => list.querySelectorAll(".progress-fill").forEach((fill) => { fill.style.width = `${fill.dataset.progress}%`; }));
  }

  function getStatsRange() {
    const value = $("#period-select").value;
    const end = value === "custom" ? $("#period-end").value || todayISO() : todayISO();
    let start;
    if (value === "all") {
      start = transactions.length ? transactions.reduce((min, tx) => tx.transaction_date < min ? tx.transaction_date : min, transactions[0].transaction_date) : end;
    } else if (value === "custom") {
      start = $("#period-start").value || end;
    } else {
      const day = new Date(`${end}T12:00:00`);
      day.setDate(day.getDate() - Number(value) + 1);
      start = dateToISO(day);
    }
    return { start, end };
  }

  function renderStatistics() {
    if (!$("#period-select")) return;
    const range = getStatsRange();
    const from = range.start <= range.end ? range.start : range.end;
    const to = range.start <= range.end ? range.end : range.start;
    const inside = transactions.filter((tx) => tx.transaction_date >= from && tx.transaction_date <= to);
    const income = inside.filter((tx) => tx.kind === "Income").reduce((sum, tx) => sum + Number(tx.amount), 0);
    const expense = inside.filter((tx) => tx.kind === "Expense").reduce((sum, tx) => sum + Number(tx.amount), 0);
    const before = transactions.filter((tx) => tx.transaction_date < from).reduce((sum, tx) => sum + (tx.kind === "Income" ? 1 : -1) * Number(tx.amount), 0);
    const balance = before + income - expense;
    const net = income - expense;
    $("#stats-balance").textContent = formatMoney(balance);
    $("#stats-income").textContent = formatMoney(income);
    $("#stats-expenses").textContent = formatMoney(expense);
    $("#stats-period-label").textContent = from === to ? formatDate(from) : `${formatDate(from)} — ${formatDate(to)}`;
    $("#period-net").textContent = `${net >= 0 ? "+" : "−"}${formatMoney(Math.abs(net))}`;
    $("#period-net").className = net >= 0 ? "positive" : "negative";
    drawChart(from, to, before);
  }

  function drawChart(from, to, openingBalance) {
    const canvas = $("#balance-chart");
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);
    const ctx = canvas.getContext("2d");
    ctx.scale(dpr, dpr);
    const width = rect.width, height = rect.height;
    const left = 86, right = 12, top = 14, bottom = 30;
    const data = [];
    const day = new Date(`${from}T12:00:00`);
    const finish = new Date(`${to}T12:00:00`);
    let balance = openingBalance;
    const totalDays = Math.floor((finish - day) / 86400000) + 1;
    const sampleEvery = Math.max(1, Math.ceil(totalDays / 400));
    let dayIndex = 0;
    while (day <= finish) {
      const iso = dateToISO(day);
      for (const tx of transactions) if (tx.transaction_date === iso) balance += (tx.kind === "Income" ? 1 : -1) * Number(tx.amount);
      if (dayIndex % sampleEvery === 0 || iso === to) data.push({ date: iso, value: balance });
      dayIndex++;
      day.setDate(day.getDate() + 1);
    }
    if (!data.length) return;
    const values = data.map((item) => item.value);
    let min = Math.min(...values), max = Math.max(...values);
    const pad = (max - min) * .12 || Math.max(1, Math.abs(max) * .08);
    min -= pad; max += pad;
    const x = (index) => left + (width - left - right) * (data.length === 1 ? .5 : index / (data.length - 1));
    const y = (value) => top + (height - top - bottom) * (1 - (value - min) / (max - min));
    chartPoints = data.map((item, index) => ({ x: x(index), y: y(item.value), date: item.date, value: item.value }));
    const styles = getComputedStyle(document.documentElement);
    ctx.font = "11px Inter, sans-serif";
    ctx.textBaseline = "middle";
    for (let line = 0; line < 4; line++) {
      const val = min + (max - min) * line / 3;
      const py = y(val);
      ctx.strokeStyle = styles.getPropertyValue("--chart-grid").trim(); ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(left, py); ctx.lineTo(width - right, py); ctx.stroke();
      ctx.fillStyle = styles.getPropertyValue("--chart-label").trim(); ctx.textAlign = "right"; ctx.fillText(formatMoney(val), left - 8, py);
    }
    const traceSmoothBalance = () => {
      ctx.beginPath();
      const points = data.map((item, index) => ({ x: x(index), y: y(item.value) }));
      ctx.moveTo(points[0].x, points[0].y);
      if (points.length < 2) return;

      const widths = points.slice(0, -1).map((point, index) => points[index + 1].x - point.x);
      const slopes = points.slice(0, -1).map((point, index) => (points[index + 1].y - point.y) / widths[index]);
      const tangents = Array(points.length).fill(0);
      const endpointTangent = (h0, h1, d0, d1) => {
        const tangent = ((2 * h0 + h1) * d0 - h0 * d1) / (h0 + h1);
        if (Math.sign(tangent) !== Math.sign(d0)) return 0;
        if (Math.sign(d0) !== Math.sign(d1) && Math.abs(tangent) > Math.abs(3 * d0)) return 3 * d0;
        return tangent;
      };

      if (points.length === 2) {
        tangents[0] = tangents[1] = slopes[0];
      } else {
        tangents[0] = endpointTangent(widths[0], widths[1], slopes[0], slopes[1]);
        const last = points.length - 1;
        tangents[last] = endpointTangent(widths[last - 1], widths[last - 2], slopes[last - 1], slopes[last - 2]);
        for (let index = 1; index < last; index++) {
          const before = slopes[index - 1], after = slopes[index];
          if (before === 0 || after === 0 || Math.sign(before) !== Math.sign(after)) continue;
          const hBefore = widths[index - 1], hAfter = widths[index];
          const w1 = 2 * hAfter + hBefore, w2 = hAfter + 2 * hBefore;
          tangents[index] = (w1 + w2) / (w1 / before + w2 / after);
        }
      }

      for (let index = 0; index < slopes.length; index++) {
        const slope = slopes[index];
        if (slope === 0) {
          tangents[index] = tangents[index + 1] = 0;
          continue;
        }
        const alpha = tangents[index] / slope, beta = tangents[index + 1] / slope;
        const magnitude = alpha * alpha + beta * beta;
        if (magnitude > 9) {
          const scale = 3 / Math.sqrt(magnitude);
          tangents[index] = scale * alpha * slope;
          tangents[index + 1] = scale * beta * slope;
        }
      }

      for (let index = 0; index < points.length - 1; index++) {
        const start = points[index], end = points[index + 1], width = widths[index];
        ctx.bezierCurveTo(
          start.x + width / 3, start.y + tangents[index] * width / 3,
          end.x - width / 3, end.y - tangents[index + 1] * width / 3,
          end.x, end.y
        );
      }
    };
    traceSmoothBalance();
    ctx.lineTo(x(data.length - 1), height - bottom); ctx.lineTo(x(0), height - bottom); ctx.closePath();
    const fill = ctx.createLinearGradient(0, top, 0, height - bottom);
    fill.addColorStop(0, styles.getPropertyValue("--chart-fill").trim()); fill.addColorStop(1, "rgba(71,127,202,.01)");
    ctx.fillStyle = fill; ctx.fill();
    traceSmoothBalance();
    ctx.strokeStyle = styles.getPropertyValue("--chart-line").trim(); ctx.lineWidth = 2.5; ctx.lineJoin = "round"; ctx.stroke();
    ctx.fillStyle = styles.getPropertyValue("--chart-line").trim();
    [0, data.length - 1].filter((index, position, indexes) => indexes.indexOf(index) === position).forEach((index) => { ctx.beginPath(); ctx.arc(x(index), y(data[index].value), 3.5, 0, Math.PI * 2); ctx.fill(); });
    ctx.fillStyle = styles.getPropertyValue("--chart-label").trim(); ctx.font = "10px Inter, sans-serif"; ctx.textAlign = "left";
    ctx.fillText(formatDate(from), left, height - 8); ctx.textAlign = "right"; ctx.fillText(formatDate(to), width - right, height - 8);
  }

  async function uploadReceipt(file) {
    if (!file) return null;
    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_").slice(-100) || "receipt";
    const path = `${userId()}/${crypto.randomUUID()}-${safeName}`;
    const { error } = await supabaseClient.storage.from("receipts").upload(path, file, {
      cacheControl: "3600", upsert: false, contentType: file.type || "application/octet-stream"
    });
    if (error) throw error;
    return path;
  }

  async function deleteReceipt(path) {
    if (!path) return;
    const { error } = await supabaseClient.storage.from("receipts").remove([path]);
    if (error) console.warn("Receipt cleanup failed:", error.message);
  }

  function parseReceiptText(text) {
    const lines = text.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
    const amounts = (line) => [...line.matchAll(/(?<![\d.,])(\d{1,3}(?:[ \u00a0]\d{3})+|\d+)[.,](\d{2})(?!\d)/g)]
      .map((match) => Number(`${match[1].replace(/[ \u00a0]/g, "")}.${match[2]}`));
    const totals = lines.filter((line) => /total|amount due|grand total|итог|всего|к оплате|сумма|yhteensä|maksettavaa|summa|att betala|totalt/i.test(line)).flatMap(amounts);
    const allAmounts = lines.flatMap(amounts);
    const total = totals.length ? Math.max(...totals) : allAmounts.length ? Math.max(...allAmounts) : null;
    const match = text.match(/(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})|\b(\d{1,2})[./-](\d{1,2})[./-](\d{2,4})\b/);
    let date = null;
    if (match) {
      const year = Number(match[1] || match[6]);
      const month = Number(match[2] || match[5]);
      const day = Number(match[3] || match[4]);
      const fullYear = year < 100 ? 2000 + year : year;
      const parsed = new Date(fullYear, month - 1, day);
      if (parsed.getFullYear() === fullYear && parsed.getMonth() === month - 1 && parsed.getDate() === day) {
        date = `${fullYear}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
      }
    }
    const paymentText = lines.join(" "); const paymentMethod = /\b(?:cash|käteinen|käteisellä|kontant)\b/i.test(paymentText) ? "Cash" : /\b(?:visa|master\s?card|debit|credit|card|kortti|kortilla|pankkikort)\b/i.test(paymentText) ? "Card" : null; const storePatterns = [/\bK[- ]?Market\b/i, /\bK[- ]?Citymarket\b/i, /\bS[- ]?Market\b/i, /\bPrisma\b/i, /\bLidl\b/i, /\bAlepa\b/i, /\bTokmanni\b/i, /\bR[- ]?Kioski\b/i, /\bHesburger\b/i, /\bIkea\b/i]; const knownStore = lines.slice(0, 12).map((line) => storePatterns.map((pattern) => line.match(pattern)).find(Boolean)).find(Boolean); const merchant = knownStore?.[0] || lines.slice(0, 6).find((line) => line.length >= 3 && line.length <= 70 && /[A-Za-zÀ-ž]/.test(line) && !/\d{3,}/.test(line) && !/(?:receipt|kuitti|kvitto|invoice|y-tunnus|alv|vat)/i.test(line)) || null; return { total, date, merchant, paymentMethod };
  }

  async function handleAuth(event) {
    event.preventDefault();
    if (!configReady) return;
    const mode = authView.dataset.mode || "signin";
    const email = $("#auth-email").value.trim();
    const password = $("#auth-password").value;
    const button = $("#auth-submit");
    button.disabled = true;
    showAuthMessage("");
    try {
      if (mode === "signup") {
        if (password !== $("#auth-confirm").value) throw new Error(t("signupMismatch"));
        const { data, error } = await supabaseClient.auth.signUp({
          email, password, options: { emailRedirectTo: window.location.href.split("#")[0] }
        });
        if (error) throw error;
        if (!data.session) showAuthMessage(t("confirmAccount"), true);
        else showAuthMessage(t("accountCreated"), true);
      } else {
        const { error } = await supabaseClient.auth.signInWithPassword({ email, password });
        if (error) throw error;
      }
    } catch (error) {
      showAuthMessage(friendlyError(error, "authFailed"));
    } finally {
      button.disabled = false;
    }
  }

  async function saveTransaction(event) {
    event.preventDefault();
    if (wizardStep < document.querySelectorAll(".wizard-step").length - 1) {
      if (wizardStepIsValid()) updateWizardStep(wizardStep + 1);
      return;
    }
    if (!wizardStepIsValid()) return;
    const file = selectedReceiptFile;
    let receiptPath = null;
    try {
      if (file) receiptPath = await uploadReceipt(file);
      const row = {
        user_id: userId(), transaction_date: $("#tx-date").value,
        kind: $("#tx-kind").value, category: $("#tx-category").value,
        amount: Number($("#tx-amount").value), note: $("#tx-note").value.trim(),
        payment_method: $("input[name='payment_method']:checked").value,
        merchant: $("#tx-merchant").value.trim() || null, receipt_path: receiptPath
      };
      const { error } = await insertTransaction(row);
      if (error) throw error;
      $("#transaction-form").reset();
      $("#transaction-dialog").close();
      selectedReceiptFile = null;
      $("#tx-receipt").value = "";
      $("#receipt-name").textContent = t("noFileSelected");
      showMessage(t("transactionAdded"));
      await refreshAll();
    } catch (error) {
      if (receiptPath) await deleteReceipt(receiptPath);
      showMessage(friendlyError(error, "saveTransactionFailed"), "error");
    }
  }

  async function createCategory(event) {
    event.preventDefault();
    const name = $("#category-name").value.trim();
    if (!name) return;
    const { error } = await supabaseClient.from("categories").insert({ user_id: userId(), name });
    if (error) return showMessage(friendlyError(error, "categorySaveFailed"), "error");
    $("#category-form").reset();
    showMessage(t("categoryAdded"));
    await refreshAll();
  }

  async function createGoal(event) {
    event.preventDefault();
    const { error } = await supabaseClient.from("goals").insert({
      user_id: userId(), name: $("#goal-name").value.trim(), target: Number($("#goal-target").value), saved: 0
    });
    if (error) return showMessage(friendlyError(error, "goalSaveFailed"), "error");
    $("#goal-form").reset();
    showMessage(t("goalCreated"));
    await refreshAll();
  }

  async function addSavings(id) {
    const goal = goals.find((item) => item.id === id);
    if (!goal) return;
    const input = window.prompt(t("addSavingsPrompt", { name: goal.name }));
    if (input === null || input.trim() === "") return;
    const amount = Number(input.replace(",", "."));
    if (!Number.isFinite(amount) || amount === 0) return showMessage(t("validNonzero"), "error");
    const saved = Math.max(0, Number(goal.saved) + amount);
    const { error } = await supabaseClient.from("goals").update({ saved }).eq("id", id).eq("user_id", userId());
    if (error) return showMessage(friendlyError(error, "goalUpdateFailed"), "error");
    await refreshAll();
  }

  async function removeTransaction(id) {
    const tx = transactions.find((item) => item.id === id);
    if (!tx || !window.confirm(t("deleteTransactionConfirm"))) return;
    const { error } = await supabaseClient.from("transactions").delete().eq("id", id).eq("user_id", userId());
    if (error) return showMessage(friendlyError(error, "deleteFailed"), "error");
    await deleteReceipt(tx.receipt_path);
    showMessage(t("transactionDeleted"));
    await refreshAll();
  }

  async function removeCategory(id, name) {
    if (!window.confirm(t("deleteCategoryConfirm", { name: displayCategoryName(name) }))) return;
    const { error } = await supabaseClient.from("categories").delete().eq("id", id).eq("user_id", userId());
    if (error) return showMessage(friendlyError(error, "deleteFailed"), "error");
    showMessage(t("categoryDeleted"));
    await refreshAll();
  }

  async function removeGoal(id) {
    if (!window.confirm(t("deleteGoalConfirm"))) return;
    const { error } = await supabaseClient.from("goals").delete().eq("id", id).eq("user_id", userId());
    if (error) return showMessage(friendlyError(error, "deleteFailed"), "error");
    showMessage(t("goalDeleted"));
    await refreshAll();
  }

  async function importLocalBackup(file) {
    if (!file) return;
    try {
      const backup = JSON.parse(await file.text());
      if (backup.format !== "moneywise-local-backup-v1") throw new Error(t("invalidBackup"));
      const importedCategories = (backup.categories || []).map((item) => ({ user_id: userId(), name: item.name }));
      if (importedCategories.length) {
        const result = await supabaseClient.from("categories").upsert(importedCategories, { onConflict: "user_id,name", ignoreDuplicates: true });
        if (result.error) throw result.error;
      }
      const importedGoals = (backup.goals || []).map((goal) => ({
        user_id: userId(), legacy_id: goal.id, name: goal.name, target: Number(goal.target), saved: Number(goal.saved || 0)
      }));
      if (importedGoals.length) {
        const result = await supabaseClient.from("goals").upsert(importedGoals, { onConflict: "user_id,legacy_id" });
        if (result.error) throw result.error;
      }
      const importedTransactions = [];
      for (const tx of backup.transactions || []) {
        let receiptPath = null;
        if (tx.receipt?.base64) {
          const bytes = Uint8Array.from(atob(tx.receipt.base64), (char) => char.charCodeAt(0));
          const blob = new Blob([bytes], { type: tx.receipt.mime_type || "application/octet-stream" });
          const name = String(tx.receipt.name || "receipt").replace(/[^a-zA-Z0-9._-]/g, "_").slice(-100);
          receiptPath = `${userId()}/import-${tx.id}-${name}`;
          const { error } = await supabaseClient.storage.from("receipts").upload(receiptPath, blob, { upsert: true, contentType: blob.type });
          if (error) throw new Error(`Receipt import failed (${name}): ${error.message}`);
        }
        importedTransactions.push({
          user_id: userId(), legacy_id: tx.id, transaction_date: tx.date,
          kind: tx.kind === "Доход" || tx.kind === "Income" ? "Income" : "Expense",
          category: tx.category || "Other", amount: Number(tx.amount), note: tx.note || "", receipt_path: receiptPath
        });
      }
      if (importedTransactions.length) {
        const { error } = await supabaseClient.from("transactions").upsert(importedTransactions, { onConflict: "user_id,legacy_id" });
        if (error) throw error;
      }
      showMessage(t("importSummary", { transactions: importedTransactions.length, goals: importedGoals.length, categories: importedCategories.length }));
      await refreshAll();
    } catch (error) {
      showMessage(friendlyError(error, "importFailed"), "error");
    } finally {
      $("#import-file").value = "";
    }
  }

  async function scanReceipt(file = selectedReceiptFile) {
    const status = $("#tx-scan-status");
    if (!file) {
      status.textContent = t("receiptRequired");
      status.classList.remove("hidden");
      return;
    }
    if (file.type === "application/pdf") {
      status.textContent = t("pdfOcr");
      status.classList.remove("hidden");
      return;
    }
    if (!window.Tesseract) {
      status.textContent = t("ocrLoadFailed");
      status.classList.remove("hidden");
      return;
    }
    status.textContent = t("scanning");
    status.classList.remove("hidden");
    try {
      const ocrLanguage = language === "fi" ? "fin" : language === "sv" ? "swe" : "eng";
      const result = await window.Tesseract.recognize(file, ocrLanguage);
      const extracted = parseReceiptText(result.data.text || "");
      if (extracted.total !== null) $("#tx-amount").value = extracted.total.toFixed(2);
      if (extracted.date) $("#tx-date").value = extracted.date; if (extracted.merchant) $("#tx-merchant").value = extracted.merchant; if (extracted.paymentMethod) { const paymentChoice = document.querySelector("input[name='payment_method'][value='" + extracted.paymentMethod + "']"); if (paymentChoice) paymentChoice.checked = true; }
      $("#tx-kind").value = "Expense";
      status.textContent = extracted.total === null ? t("scannedCheck") : t("scannedReview");
      updateWizardStep(extracted.total === null ? 0 : 1);
    } catch (error) {
      status.textContent = friendlyError(error, "scanFailed");
      updateWizardStep(0);
    }
  }

  function setTab(tab, shouldScroll = true) {
    activeTab = tab;
    document.querySelectorAll(".nav-item[data-tab]").forEach((item) => item.classList.toggle("active", item.dataset.tab === tab));
    $("#page-title").textContent = t(({ transactions: "transactions", statistics: "statistics", categories: "categories", goals: "savingsGoals", settings: "settings" })[tab]);
    if (shouldScroll) document.querySelector(`#tab-${tab}`).scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
    if (tab === "statistics") renderStatistics();
    if (matchMedia("(max-width: 760px)").matches) appView.classList.remove("sidebar-open");
    updateMenuLabel();
  }

  function bindEvents() {
    document.querySelectorAll(".language-select").forEach((select) => {
      select.addEventListener("change", (event) => changeLanguage(event.target.value));
    });
    applyTheme();
    $("#theme-select").addEventListener("change", (event) => {
      theme = event.target.value === "dark" ? "dark" : "light";
      localStorage.setItem(THEME_KEY, theme);
      applyTheme();
    });
    $("#menu-toggle").addEventListener("click", () => {
      if (matchMedia("(max-width: 760px)").matches) appView.classList.toggle("sidebar-open");
      else appView.classList.toggle("sidebar-collapsed");
      updateMenuLabel();
    });
    $("#sidebar-scrim").addEventListener("click", () => { appView.classList.remove("sidebar-open"); updateMenuLabel(); });
    $("#auth-form").addEventListener("submit", handleAuth);
    $("#recovery-form").addEventListener("submit", async (event) => {
      event.preventDefault();
      const password = $("#new-password").value;
      const message = $("#recovery-message");
      if (password !== $("#new-password-confirm").value) {
        message.textContent = t("passwordsMismatch");
        return;
      }
      const button = event.currentTarget.querySelector("button[type=submit]");
      button.disabled = true;
      const { error } = await supabaseClient.auth.updateUser({ password });
      button.disabled = false;
      if (error) {
        message.textContent = friendlyError(error, "couldNotLoad");
        return;
      }
      $("#recovery-view").classList.add("hidden");
      $("#recovery-form").reset();
      showMessage(t("passwordUpdated"));
    });
    $("#auth-toggle").addEventListener("click", () => setAuthMode((authView.dataset.mode || "signin") === "signup" ? "signin" : "signup"));
    $("#forgot-password").addEventListener("click", async () => {
      if (!configReady) return;
      const email = $("#auth-email").value.trim();
      if (!email) return showAuthMessage(t("enterEmail"));
      const { error } = await supabaseClient.auth.resetPasswordForEmail(email, { redirectTo: window.location.href.split("#")[0] });
      showAuthMessage(error ? friendlyError(error, "authFailed") : t("resetSent"), !error);
    });
    $("#reset-password").addEventListener("click", async () => {
      const email = session?.user?.email;
      if (!email) return showMessage(t("enterEmail"), "error");
      const { error } = await supabaseClient.auth.resetPasswordForEmail(email, { redirectTo: window.location.href.split("#")[0] });
      showMessage(error ? friendlyError(error, "authFailed") : t("resetSent"), error ? "error" : "success");
    });
    $("#profile-form").addEventListener("submit", saveProfile);
    $("#choose-avatar").addEventListener("click", () => $("#profile-photo").click());
    $("#profile-photo").addEventListener("change", (event) => {
      $("#profile-message").classList.remove("success");
      const file = event.target.files[0];
      if (!file) return;
      if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
        $("#profile-message").textContent = t("photoTypeInvalid");
        event.target.value = "";
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        $("#profile-message").textContent = t("photoTooLarge");
        event.target.value = "";
        return;
      }
      profilePhotoFile = file;
      if (profilePhotoPreviewUrl) URL.revokeObjectURL(profilePhotoPreviewUrl);
      profilePhotoPreviewUrl = URL.createObjectURL(file);
      setProfileAvatar(profilePhotoPreviewUrl);
      $("#profile-message").textContent = "";
    });
    $("#remove-avatar").addEventListener("click", removeProfilePhoto);
    $("#profile-avatar-image").addEventListener("error", () => setProfileAvatar(""));
    $("#sign-out").addEventListener("click", async () => {
      const { error } = await supabaseClient.auth.signOut();
      if (error) showMessage(friendlyError(error, "couldNotLoad"), "error");
    });
    $("#main-nav").addEventListener("click", (event) => {
      const button = event.target.closest("[data-tab]");
      if (button) setTab(button.dataset.tab);
    });
    document.querySelector(".settings-shortcut").addEventListener("click", () => setTab("settings"));
    const sectionObserver = new IntersectionObserver((entries) => {
      const current = entries.filter((entry) => entry.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
      if (current) setTab(current.target.id.replace("tab-", ""), false);
    }, { rootMargin: "-120px 0px -65% 0px", threshold: 0 });
    document.querySelectorAll(".tab-panel").forEach((section) => sectionObserver.observe(section));
    $("#transaction-form").addEventListener("submit", saveTransaction);
    $("#open-manual-transaction").addEventListener("click", () => openTransactionWizard());
    $("#open-receipt-scan").addEventListener("click", () => { $("#tx-receipt").value = ""; $("#tx-receipt").click(); });
    $("#tx-step-next").addEventListener("click", () => { if (wizardStepIsValid()) updateWizardStep(wizardStep + 1); });
    $("#tx-step-back").addEventListener("click", () => updateWizardStep(wizardStep - 1));
    $("#close-transaction-dialog").addEventListener("click", () => $("#transaction-dialog").close());
    $("#transaction-dialog").addEventListener("click", (event) => { if (event.target === event.currentTarget) event.currentTarget.close(); });
    $("#tx-receipt").addEventListener("change", (event) => {
      const file = event.target.files[0];
      if (!file) return;
      selectedReceiptFile = file;
      $("#receipt-name").textContent = file.name || t("receiptPhotoSelected");
      openTransactionWizard({ preserveReceipt: true });
      scanReceipt(file);
    });
    const handleTransactionDelete = (event) => {
      const button = event.target.closest(".delete-transaction");
      if (button) removeTransaction(button.dataset.id);
    };
    $("#transaction-rows").addEventListener("click", handleTransactionDelete);
    $("#transaction-cards").addEventListener("click", handleTransactionDelete);
    $("#category-form").addEventListener("submit", createCategory);
    $("#category-list").addEventListener("click", (event) => {
      const button = event.target.closest(".delete-category");
      if (button) return removeCategory(button.dataset.id, button.dataset.name);
      const card = event.target.closest(".category-open");
      if (card) openCategoryTransactions(card.dataset.category);
    });
    $("#close-category-dialog").addEventListener("click", () => $("#category-transactions-dialog").close());
    $("#category-transactions-dialog").addEventListener("click", (event) => { if (event.target === event.currentTarget) event.currentTarget.close(); });
    const chart = $("#balance-chart");
    chart.addEventListener("pointermove", (event) => {
      if (!chartPoints.length) return;
      const bounds = chart.getBoundingClientRect();
      const localX = event.clientX - bounds.left;
      const plotLeft = chartPoints[0].x;
      const plotWidth = chartPoints[chartPoints.length - 1].x - plotLeft;
      if (localX < plotLeft - 8 || localX > plotLeft + plotWidth + 8) return hideChartTooltip();
      const index = plotWidth ? Math.max(0, Math.min(chartPoints.length - 1, Math.round((localX - plotLeft) / plotWidth * (chartPoints.length - 1)))) : 0;
      showChartTooltip(index);
    });
    chart.addEventListener("pointerleave", (event) => { if (event.pointerType !== "touch") hideChartTooltip(); });
    chart.addEventListener("click", (event) => {
      if (!chartPoints.length) return;
      const bounds = chart.getBoundingClientRect();
      const localX = event.clientX - bounds.left;
      const plotLeft = chartPoints[0].x;
      const plotWidth = chartPoints[chartPoints.length - 1].x - plotLeft;
      if (localX < plotLeft - 8 || localX > plotLeft + plotWidth + 8) return hideChartTooltip();
      const index = plotWidth ? Math.max(0, Math.min(chartPoints.length - 1, Math.round((localX - plotLeft) / plotWidth * (chartPoints.length - 1)))) : 0;
      showChartTooltip(index);
    });
    chart.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      const current = Number(chart.dataset.activePoint || 0);
      const next = Math.max(0, Math.min(chartPoints.length - 1, current + (event.key === "ArrowRight" ? 1 : -1)));
      showChartTooltip(next);
    });
    $("#goal-form").addEventListener("submit", createGoal);
    $("#goal-list").addEventListener("click", (event) => {
      const add = event.target.closest(".add-to-goal");
      const remove = event.target.closest(".delete-goal");
      if (add) addSavings(add.dataset.id);
      if (remove) removeGoal(remove.dataset.id);
    });
    $("#period-select").addEventListener("change", () => {
      const custom = $("#period-select").value === "custom";
      $("#period-start").classList.toggle("hidden", !custom);
      $("#period-end").classList.toggle("hidden", !custom);
      if (custom) {
        $("#period-start").value ||= transactions.at(-1)?.transaction_date || todayISO();
        $("#period-end").value ||= todayISO();
      }
      renderStatistics();
    });
    $("#period-start").addEventListener("change", renderStatistics);
    $("#period-end").addEventListener("change", renderStatistics);
    $("#import-data").addEventListener("click", () => $("#import-file").click());
    $("#import-file").addEventListener("change", (event) => importLocalBackup(event.target.files[0]));
    window.addEventListener("resize", () => { if (activeTab === "statistics") renderStatistics(); });
    $("#tx-date").value = todayISO();
  }

  function initialize() {
    bindEvents();
    applyTheme();
    applyLanguage();
    if (!configReady || !window.supabase?.createClient) {
      const warning = $("#setup-warning");
      warning.textContent = t("setupWarning");
      warning.classList.remove("hidden");
      $("#auth-submit").disabled = true;
      return;
    }
    supabaseClient = window.supabase.createClient(config.supabaseUrl, config.supabaseKey);
    supabaseClient.auth.onAuthStateChange((event, newSession) => {
      renderSession(newSession);
      if (event === "PASSWORD_RECOVERY") $("#recovery-view").classList.remove("hidden");
    });
    supabaseClient.auth.getSession().then(({ data, error }) => {
      if (error) showAuthMessage(friendlyError(error, "signinFailed"));
      renderSession(data?.session || null);
    });
  }

  initialize();
})();
