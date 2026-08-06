document.addEventListener("DOMContentLoaded", function () {


    const htmlEl = document.documentElement;
    const themeToggleBtn = document.getElementById("theme-toggle-button");



    function applyTheme(isDark) {
        if (isDark) {
            htmlEl.classList.add("dark");
        } else {
            htmlEl.classList.remove("dark");
        }

        if (themeToggleBtn) {
            themeToggleBtn.setAttribute("aria-pressed", isDark ? "true" : "false");
        }
    }


    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "light") {
        applyTheme(false);
    } else if (savedTheme === "dark") {
        applyTheme(true);
    } else {
        applyTheme(htmlEl.classList.contains("dark"));
    }


    if (themeToggleBtn) {
        themeToggleBtn.addEventListener("click", function () {
            const isDarkNow = htmlEl.classList.contains("dark");
            applyTheme(!isDarkNow);
            localStorage.setItem("theme", !isDarkNow ? "dark" : "light");
        });
    }




    const scrollTopBtn = document.getElementById("scroll-to-top");

    if (scrollTopBtn) {
        window.addEventListener("scroll", function () {
            if (window.scrollY > 400) {
                scrollTopBtn.classList.remove("opacity-0", "invisible");
            } else {
                scrollTopBtn.classList.add("opacity-0", "invisible");
            }
        });
    }
    scrollTopBtn.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });







    const settingsToggle = document.getElementById("settings-toggle");
    const settingsSidebar = document.getElementById("settings-sidebar");
    const closeSettingsBtn = document.getElementById("close-settings");



    function openSettings() {
        settingsSidebar.classList.remove("translate-x-full");
        settingsSidebar.setAttribute("aria-hidden", "false");
        settingsToggle.setAttribute("aria-expanded", "true");
    }



    function closeSettings() {

        settingsSidebar.classList.add("translate-x-full");
        settingsSidebar.setAttribute("aria-hidden", "true");
        settingsToggle.setAttribute("aria-expanded", "false");
    }

    if (settingsToggle && settingsSidebar && closeSettingsBtn) {
        settingsToggle.addEventListener("click", function () {
            const isOpen = !settingsSidebar.classList.contains("translate-x-full");

            if (isOpen) {
                closeSettings();
            } else {
                openSettings();
            }
        });


        closeSettingsBtn.addEventListener("click", closeSettings);
        document.addEventListener("click", function (e) {
            const isOpen = !settingsSidebar.classList.contains("translate-x-full");
            if (!isOpen) return;

            const clickedInsideSidebar = settingsSidebar.contains(e.target);
            const clickedToggleBtn = settingsToggle.contains(e.target);

            if (!clickedInsideSidebar && !clickedToggleBtn) {
                closeSettings();
            }


        });


        document.addEventListener("keydown", function (e) {
            if (e.key === "Escape") {
                closeSettings();
            }
        });



    }





    const fontOptions = document.querySelectorAll(".font-option");
    const bodyEl = document.body;
    const fontClasses = ["font-alexandria", "font-tajawal", "font-cairo"];


    function setActiveFontButton(fontName) {
        for (let i = 0; i < fontOptions.length; i++) {
            let btn = fontOptions[i];
            if (btn.getAttribute("data-font") === fontName) {
                btn.classList.add("active");
                btn.setAttribute("aria-checked", "true");
            } else {
                btn.classList.remove("active");
                btn.setAttribute("aria-checked", "false");
            }
        }
    }




    function applyFont(fontName) {
        for (let i = 0; i < fontClasses.length; i++) {
            bodyEl.classList.remove(fontClasses[i]);
        }
        bodyEl.classList.add("font-" + fontName);
        setActiveFontButton(fontName);
    }



    const savedFont = localStorage.getItem("selectedFont") || "tajawal";
    applyFont(savedFont);

    for (let f = 0; f < fontOptions.length; f++) {
        fontOptions[f].addEventListener("click", function () {
            let fontName = this.getAttribute("data-font");
            applyFont(fontName);
            localStorage.setItem("selectedFont", fontName);
        });
    }


    const colorsGrid = document.getElementById("theme-colors-grid");
    const rootStyle = document.documentElement.style;

    const colorThemes = [
        { name: "blue", primary: "#0ea5e9", secondary: "#38bdf8", accent: "#0284c7" },
        { name: "green", primary: "#10b981", secondary: "#34d399", accent: "#059669" },
        { name: "coral", primary: "#f2665c", secondary: "#fb7185", accent: "#e11d48" },
        { name: "indigo", primary: "#8b5cf6", secondary: "#a78bfa", accent: "#7c3aed" },
        { name: "orange", primary: "#f97316", secondary: "#fb923c", accent: "#ea580c" },
        { name: "red", primary: "#ef4444", secondary: "#f87171", accent: "#dc2626" }
    ];


    function applyColorTheme(theme, save) {
        rootStyle.setProperty("--color-primary", theme.primary);
        rootStyle.setProperty("--color-secondary", theme.secondary);
        rootStyle.setProperty("--color-accent", theme.accent);

        const swatches = colorsGrid.querySelectorAll(".color-swatch");
        for (let i = 0; i < swatches.length; i++) {
            if (swatches[i].getAttribute("data-theme-name") === theme.name) {
                swatches[i].classList.add(
                    "ring-2",
                    "ring-offset-2",
                    "ring-primary",
                    "ring-offset-white",
                    "dark:ring-offset-slate-900"
                );
            } else {
                swatches[i].classList.remove(
                    "ring-2",
                    "ring-offset-2",
                    "ring-primary",
                    "ring-offset-white",
                    "dark:ring-offset-slate-900"
                );
            }
        }

        if (save) {
            localStorage.setItem("selectedColorTheme", theme.name);
        }
    }

    function findThemeByName(name) {
        for (let i = 0; i < colorThemes.length; i++) {
            if (colorThemes[i].name === name) {
                return colorThemes[i];
            }
        }
        return colorThemes[0];
    }

    if (colorsGrid) {
        
        for (let c = 0; c < colorThemes.length; c++) {
            const theme = colorThemes[c];
            const swatch = document.createElement("button");
            swatch.type = "button";
            swatch.className =
                "color-swatch w-full rounded-full transition-all duration-300 hover:scale-110 cursor-pointer";
            swatch.style.aspectRatio = "1 / 1";
            swatch.setAttribute("data-theme-name", theme.name);
            swatch.setAttribute("aria-label", "لون " + theme.name);
            swatch.style.background =
                "linear-gradient(135deg, " + theme.primary + ", " + theme.accent + ")";
            (function (currentTheme) {
                swatch.addEventListener("click", function () {
                    applyColorTheme(currentTheme, true);
                });
            })(theme);

            colorsGrid.appendChild(swatch);
        }

        const savedColorName = localStorage.getItem("selectedColorTheme") || "indigo";
        applyColorTheme(findThemeByName(savedColorName), false);
    }


    

    const resetBtn = document.getElementById("reset-settings");
    if (resetBtn) {
        resetBtn.addEventListener("click", function () {
            localStorage.removeItem("selectedFont");
            localStorage.removeItem("selectedColorTheme");
            applyFont("tajawal");
            applyColorTheme(colorThemes[0], false);
        });
    }

    const filterButtons = document.querySelectorAll(".portfolio-filter");
    const portfolioItems = document.querySelectorAll(".portfolio-item");

    const activeFilterClasses = [
        "bg-linear-to-r",
        "from-primary",
        "to-secondary",
        "text-white",
        "hover:shadow-lg",
        "hover:shadow-primary/50"
    ];
    const inactiveFilterClasses = [
        "bg-white",
        "dark:bg-slate-800",
        "text-slate-600",
        "dark:text-slate-300",
        "hover:bg-slate-100",
        "dark:hover:bg-slate-700",
        "border",
        "border-slate-300",
        "dark:border-slate-700"
    ];

    function setFilterButtonState(btn, isActive) {
        if (isActive) {
            btn.classList.add("active");
            btn.classList.remove.apply(btn.classList, inactiveFilterClasses);
            btn.classList.add.apply(btn.classList, activeFilterClasses);
            btn.setAttribute("aria-pressed", "true");
        }
        else {
            btn.classList.remove("active");
            btn.classList.remove.apply(btn.classList, activeFilterClasses);
            btn.classList.add.apply(btn.classList, inactiveFilterClasses);
            btn.setAttribute("aria-pressed", "false");
        }
    }








    for (let b = 0; b < filterButtons.length; b++) {
        filterButtons[b].addEventListener("click", function () {
            let selectedFilter = this.getAttribute("data-filter");

            for (let i = 0; i < filterButtons.length; i++) {
                setFilterButtonState(filterButtons[i], filterButtons[i] === this);
            }

            for (let j = 0; j < portfolioItems.length; j++) {
                let item = portfolioItems[j];
                let category = item.getAttribute("data-category");

                if (selectedFilter === "all" || category === selectedFilter) {
                    item.classList.remove("hidden");
                } else {
                    item.classList.add("hidden");
                }
            }
        });
    }






    const carousel = document.getElementById("testimonials-carousel");
    const testimonialCards = document.querySelectorAll(".testimonial-card");
    const nextBtn = document.getElementById("next-testimonial");
    const prevBtn = document.getElementById("prev-testimonial");
    const indicators = document.querySelectorAll(".carousel-indicator");


    let currentIndex = 0;
    const totalCards = testimonialCards.length;




    function getVisibleCount() {
        let width = window.innerWidth;
        if (width >= 1024) return 3;
        if (width >= 640) return 2;
        return 1;
    }


    function updateCarousel() {
        const visibleCount = getVisibleCount();
        let maxIndex = totalCards - visibleCount;
        if (maxIndex < 0) maxIndex = 0;

        if (currentIndex > maxIndex) currentIndex = maxIndex;
        if (currentIndex < 0) currentIndex = 0;

        const offset = -(currentIndex * (100 / visibleCount));
        carousel.style.transform = "translateX(" + offset + "%)";


        let indicatorIndex = currentIndex;
        if (indicatorIndex > indicators.length - 1) {
            indicatorIndex = indicators.length - 1;
        }


        for (let i = 0; i < indicators.length; i++) {
            if (i === indicatorIndex) {
                indicators[i].classList.remove("dark:bg-slate-600");
                indicators[i].classList.add("bg-accent");
                indicators[i].setAttribute("aria-selected", "true");
            } else {
                indicators[i].classList.remove("bg-accent");
                indicators[i].classList.add("dark:bg-slate-600");
                indicators[i].setAttribute("aria-selected", "false");
            }
        }
    }
    if (carousel && totalCards > 0) {
        if (nextBtn) {
            nextBtn.addEventListener("click", function () {
                const visibleCount = getVisibleCount();
                let maxIndex = totalCards - visibleCount;
                if (currentIndex < maxIndex) {
                    currentIndex++;
                }
                updateCarousel();
            });
        }

        if (prevBtn) {
            prevBtn.addEventListener("click", function () {
                if (currentIndex > 0) {
                    currentIndex--;
                }
                updateCarousel();
            });
        }


        for (let d = 0; d < indicators.length; d++) {
            indicators[d].addEventListener("click", function () {
                const dataIndex = parseInt(this.getAttribute("data-index"), 10);
                currentIndex = dataIndex;
                updateCarousel();
            });
        }

        window.addEventListener("resize", updateCarousel);
        updateCarousel();
    }
    const customSelects = document.querySelectorAll(".custom-select");

    function closeAllSelects() {
        for (let i = 0; i < customSelects.length; i++) {
            const select = customSelects[i];
            const options = select.parentElement.querySelector(".custom-options");
            const icon = select.querySelector("i");
            options.classList.add("hidden");
            select.setAttribute("aria-expanded", "false");
            if (icon) icon.classList.remove("rotate-180");
        }
    }

    for (let s = 0; s < customSelects.length; s++) {
        const selectTrigger = customSelects[s];
        const wrapper = selectTrigger.parentElement;
        const optionsList = wrapper.querySelector(".custom-options");
        const icon = selectTrigger.querySelector("i");
        const selectedTextEl = selectTrigger.querySelector(".selected-text");
        const fieldName = selectTrigger.getAttribute("data-name");


        const hiddenInput = document.createElement("input");
        hiddenInput.type = "hidden";
        hiddenInput.name = fieldName;
        wrapper.appendChild(hiddenInput);

        selectTrigger.addEventListener("click", function () {
            const thisOptions = this.parentElement.querySelector(".custom-options");
            const isCurrentlyOpen = !thisOptions.classList.contains("hidden");
            closeAllSelects();
            if (!isCurrentlyOpen) {
                thisOptions.classList.remove("hidden");
                this.setAttribute("aria-expanded", "true");
                const thisIcon = this.querySelector("i");
                if (thisIcon) thisIcon.classList.add("rotate-180");
            }
        });


        selectTrigger.addEventListener("keydown", function (e) {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                this.click();
            }
        });

        const optionItems = optionsList.querySelectorAll(".custom-option");
        for (let o = 0; o < optionItems.length; o++) {
            optionItems[o].addEventListener("click", function () {
                const value = this.getAttribute("data-value");
                const parentWrapper = this.closest(".custom-select-wrapper");
                const trigger = parentWrapper.querySelector(".custom-select");
                const text = trigger.querySelector(".selected-text");
                const input = parentWrapper.querySelector('input[type="hidden"]');

                text.textContent = value;
                text.classList.remove("text-slate-500", "dark:text-slate-400");
                text.classList.add("text-slate-800", "dark:text-white");
                input.value = value;

                closeAllSelects();
            });
        }
    }


    document.addEventListener("click", function (e) {
        for (let i = 0; i < customSelects.length; i++) {
            const wrapperEl = customSelects[i].parentElement;
            if (!wrapperEl.contains(e.target)) {
                const optionsEl = wrapperEl.querySelector(".custom-options");
                if (optionsEl && !optionsEl.classList.contains("hidden")) {
                    optionsEl.classList.add("hidden");
                    customSelects[i].setAttribute("aria-expanded", "false");
                    const iconEl = customSelects[i].querySelector("i");
                    if (iconEl) iconEl.classList.remove("rotate-180");
                }
            }
        }
    });






    const contactForm = document.querySelector("#contact form");

    function showFormMessage(message, isSuccess) {
        const existingMsg = document.getElementById("form-feedback-message");
        if (existingMsg) existingMsg.remove();

        const msgBox = document.createElement("div");
        msgBox.id = "form-feedback-message";
        msgBox.textContent = message;
        msgBox.className =
            "mt-4 p-4 rounded-xl text-center font-bold " +
            (isSuccess
                ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30"
                : "bg-red-500/10 text-red-600 dark:text-red-400 border border-red-500/30");

        contactForm.appendChild(msgBox);

        setTimeout(function () {
            msgBox.remove();
        }, 4000);
    }

    if (contactForm) {
        contactForm.addEventListener("submit", function (e) {
            e.preventDefault();

            const nameInput = document.getElementById("full-name");
            const emailInput = document.getElementById("email");
            const phoneInput = document.getElementById("phone");
            const detailsInput = document.getElementById("project-details");

            const namePattern = /^[\u0621-\u064Aa-zA-Z\s]{3,}$/;
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            const phonePattern = /^(\+20|0)?1[0125][0-9]{8}$/;

            if (!namePattern.test(nameInput.value.trim())) {
                showFormMessage("من فضلك أدخل اسم صحيح (3 أحرف على الأقل)", false);
                nameInput.focus();
                return;
            }

            if (!emailPattern.test(emailInput.value.trim())) {
                showFormMessage("من فضلك أدخل بريد إلكتروني صحيح", false);
                emailInput.focus();
                return;
            }

            if (phoneInput.value.trim() !== "" && !phonePattern.test(phoneInput.value.trim())) {
                showFormMessage("رقم الهاتف مش صحيح، اكتبه بصيغة مصرية زي 01012345678", false);
                phoneInput.focus();
                return;
            }

            if (detailsInput.value.trim().length < 10) {
                showFormMessage("اكتب تفاصيل أكتر عن مشروعك (10 أحرف على الأقل)", false);
                detailsInput.focus();
                return;
            }


            showFormMessage("تم إرسال رسالتك بنجاح! هرد عليك في أقرب وقت 🎉", true);
            contactForm.reset();

            const hiddenInputs = contactForm.querySelectorAll('input[type="hidden"]');
            for (let h = 0; h < hiddenInputs.length; h++) {
                hiddenInputs[h].value = "";
            }
            const selectedTexts = contactForm.querySelectorAll(".selected-text");
            const placeholders = ["اختر نوع المشروع", "اختر الميزانية"];
            for (let p = 0; p < selectedTexts.length; p++) {
                selectedTexts[p].textContent = placeholders[p];
                selectedTexts[p].classList.add("text-slate-500", "dark:text-slate-400");
                selectedTexts[p].classList.remove("text-slate-800", "dark:text-white");
            }
        });
    }

    const navLinks = document.querySelectorAll(".nav-links a[href^='#']");
    const sections = [];

    for (let i = 0; i < navLinks.length; i++) {
        const targetId = navLinks[i].getAttribute("href").substring(1);
        const targetSection = document.getElementById(targetId);
        if (targetSection) {
            sections.push({ link: navLinks[i], section: targetSection });
        }
    }

    const headerEl = document.getElementById("header");

    function setActiveNavLink() {
        const headerHeight = headerEl ? headerEl.offsetHeight : 0;
        const scrollPosition = window.scrollY + headerHeight + 50;

        let currentSection = sections[0];

        for (let i = 0; i < sections.length; i++) {
            if (sections[i].section.offsetTop <= scrollPosition) {
                currentSection = sections[i];
            }
        }

        for (let i = 0; i < sections.length; i++) {
            const link = sections[i].link;
            if (sections[i] === currentSection) {
                link.classList.add("text-primary", "font-bold", "underline", "underline-offset-4", "decoration-2");
                link.classList.remove("text-slate-600", "dark:text-slate-300");
                link.setAttribute("aria-current", "true");
            } else {
                link.classList.remove("text-primary", "font-bold", "underline", "underline-offset-4", "decoration-2");
                link.classList.add("text-slate-600", "dark:text-slate-300");
                link.removeAttribute("aria-current");
            }
        }
    }

    if (sections.length > 0) {
        window.addEventListener("scroll", setActiveNavLink);
        window.addEventListener("resize", setActiveNavLink);
        setActiveNavLink();
    }
});