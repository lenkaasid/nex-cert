
        document.querySelectorAll('.dropdown-submenu > a').forEach(item => {
            item.addEventListener('click', function (e) {
                const submenu = this.nextElementSibling; // The <ul> submenu
                submenu.style.display = (submenu.style.display === 'block') ? 'none' : 'block';
                e.stopPropagation(); // Prevent the event from bubbling up
            });
        });

        // To close the submenu if clicked anywhere else on the page
        document.addEventListener('click', function (e) {
            if (!e.target.closest('.dropdown-submenu')) {
                document.querySelectorAll('.dropdown-submenu ul').forEach(submenu => {
                    submenu.style.display = 'none';
                });
            }
        });



    