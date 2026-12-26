import HomeView from './pages/HomeView.vue'
import FeaturesView from './pages/FeaturesView.vue'
import CloudEditingView from './pages/CloudEditingView.vue'
import DownloadView from './pages/DownloadView.vue'
import FaqView from './pages/FaqView.vue'
import PrivacyView from './pages/PrivacyView.vue'
import TermsView from './pages/TermsView.vue'

export const routes = [
  { path: '/', name: 'home', component: HomeView },
  { path: '/features', name: 'features', component: FeaturesView },
  { path: '/cloud-editing', name: 'cloud-editing', component: CloudEditingView },
  { path: '/download', name: 'download', component: DownloadView },
  { path: '/faq', name: 'faq', component: FaqView },
  { path: '/privacy', name: 'privacy', component: PrivacyView },
  { path: '/terms', name: 'terms', component: TermsView },
]