class ConceptalizeApp {
    constructor() {
        console.log('Initializing ConceptalizeApp');
        
        // Initialize columns
        const mainContent = document.querySelector('.main-content');
        this.columns = {
            discussion: mainContent.querySelector('#discussion'),
            analysis: mainContent.querySelector('#analysis'),
            concepts: mainContent.querySelector('#concepts')
        };
        
        // Debug: Check if columns are found
        console.log('Columns found:', this.columns);
        Object.keys(this.columns).forEach(key => {
            if (!this.columns[key]) {
                console.error(`Column with ID ${key} not found!`);
            }
        });
        
        // Initialize buttons
        this.columnToggles = document.querySelectorAll('.column-toggle');
        this.tabButtons = document.querySelectorAll('.tab-button');
        
        // Debug: Check if toggle buttons are found
        console.log('Toggle buttons found:', this.columnToggles.length);
        
        // Initialize event listeners
        this.initializeEventListeners();
        this.checkColumnVisibility();
    }
    }

    initializeEventListeners() {
        document.querySelectorAll('[data-column]').forEach(button => {
            button.addEventListener('click', () => this.toggleColumn(button));
        });

        document.querySelectorAll('[data-tab]').forEach(button => {
            button.addEventListener('click', () => this.switchTab(button));
        });

        // Window resize event
        window.addEventListener('resize', () => this.checkColumnVisibility());
    }

    toggleColumn(toggleButton) {
        console.log('Toggle button clicked:', toggleButton.dataset.column);
        
        // Get icons
        const iconsContainer = toggleButton.querySelector('div');
        const eyeIcon = iconsContainer.querySelector('svg:first-child');
        const eyeSlashIcon = iconsContainer.querySelector('svg:last-child');
        
        // Validate icons
        if (!eyeIcon || !eyeSlashIcon) {
            console.error('Missing icons in toggle button');
            return;
        }
        
        const columnId = toggleButton.dataset.column;
        const column = this.columns[columnId];
        
        // Validate column
        if (!column) {
            console.error(`Column ${columnId} not found in columns object`);
            return;
        }
        
        console.log('Current column display:', column.style.display);

        // Toggle column visibility
        if (column.style.display === 'none' || !column.style.display) {
            column.style.display = 'flex';
            eyeIcon.classList.remove('opacity-0');
            eyeIcon.classList.add('opacity-100');
            eyeSlashIcon.classList.remove('opacity-100');
            eyeSlashIcon.classList.add('opacity-0');
            column.classList.remove('hidden');
            column.classList.add('flex');
        } else {
            column.style.display = 'none';
            eyeIcon.classList.remove('opacity-100');
            eyeIcon.classList.add('opacity-0');
            eyeSlashIcon.classList.remove('opacity-0');
            eyeSlashIcon.classList.add('opacity-100');
            column.classList.add('hidden');
            column.classList.remove('flex');
        }

        // Add transition classes
        eyeIcon.style.transition = 'opacity 0.2s ease-in-out';
        eyeSlashIcon.style.transition = 'opacity 0.2s ease-in-out';

        this.checkColumnVisibility();
        
        // Update the button's active state
        toggleButton.classList.toggle('bg-blue-100');
        toggleButton.classList.toggle('text-blue-800');
    }

    switchTab(tabButton) {
        const tabId = tabButton.dataset.tab;
        const tabContent = document.querySelector('.tab-content');
        const panels = tabContent.querySelectorAll('.tab-panel');

        // Remove active class from all tabs
        document.querySelectorAll('.tab-button').forEach(button => {
            button.classList.remove('active');
        });

        // Remove active class from all panels
        panels.forEach(panel => {
            panel.classList.remove('active');
        });

        // Add active class to selected tab
        tabButton.classList.add('active');

        // Add active class to corresponding panel
        const activePanel = tabContent.querySelector(`[data-tab="${tabId}"]`);
        if (activePanel) {
            activePanel.classList.add('active');
        }
    }

    checkColumnVisibility() {
        const visibleColumns = Object.values(this.columns)
            .filter(column => column.style.display !== 'none');

        const width = 100 / visibleColumns.length + '%';
        visibleColumns.forEach(column => {
            column.style.width = width;
            column.style.flex = `0 0 ${width}`;
        });

        if (visibleColumns.length === 1) {
            visibleColumns[0].style.width = '100%';
            visibleColumns[0].style.flex = '1 1 100%';
        }
    }
}

// Initialize the app when DOM is loaded
window.addEventListener('DOMContentLoaded', () => {
    new ConceptalizeApp();
});
