document.addEventListener('alpine:init', () => {
    Alpine.data('signupForm', () => ({
        username: '',
        password: '',
        passwordConfirm: '',
        belt: '',
        bio: '',
        newsletter: true,
        showPass: false,
        showPasswordConfirm: false,
        errors: {},
        salary:'',
        level: '',
        levelChoice: ['Beginning Level', 'Mid Level', 'Senior', 'Tech Lead'],
       salaryChoice:[ 'Under $50K','$50K - $60K','$60K - $70K','$70K - $80K','$80K - $90K','$90K - $100K', '$100K - $125K'],
        success: false,

        validateForm() {
            this.errors = {}

            if (this.username.length < 3) {
                this.errors.username = 'Username must be at least 3 characters.'
            }
            if (this.password.length < 6) {
                this.errors.password = 'Password must be at least 6 characters.'
            }
            if (this.password !== this.passwordConfirm) {
                this.errors.passwordConfirm = 'Passwords do not match.'
            }
            if (!this.level) {
                this.errors.level = 'Please Choose the Level.'
            }
            if (!this.salary) {
                this.errors.salary = 'Please Choose the salary.'
            }
            if (this.bio.length < 10) {
                this.errors.bio = 'Bio must be at least 10 characters.'
            }

        },

        submitForm($event) {
            this.validateForm()

            if (Object.keys(this.errors).length === 0) {
                console.log(this.username, this.password, this.level,this.salary,this.bio, this.newsletter)

                $event.target.reset()

                this.success = true
            }
        }
    }))
})