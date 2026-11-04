import Vue from 'vue'
import App from './components/App.vue'
import './vscode_extension'
import './browser'

new Vue({
    components: { App },
    template: '<App/>'
 }).$mount(document.getElementById('app'))
