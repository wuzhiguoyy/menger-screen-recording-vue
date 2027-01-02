import HomeView from './pages/HomeView.vue'
import FeaturesView from './pages/FeaturesView.vue'
import CloudEditingView from './pages/CloudEditingView.vue'
import DownloadView from './pages/DownloadView.vue'
import GuidesView from './pages/GuidesView.vue'
import HowToScreenRecordWindows from './pages/HowToScreenRecordWindows.vue'
import ScreenRecordWithSound from './pages/ScreenRecordWithSound.vue'
import ScreenRecordWithCamera from './pages/ScreenRecordWithCamera.vue'
import RecordEditAndShare from './pages/RecordEditAndShare.vue'
import HowToChooseScreenRecorder from './pages/HowToChooseScreenRecorder.vue'
import WebRecorderCompare from './pages/WebRecorderCompare.vue'
import SelfMediaGuide from './pages/SelfMediaGuide.vue'
import GameScreenRecording from './pages/GameScreenRecording.vue'
import CourseRecording from './pages/CourseRecording.vue'
import MeetingRecording from './pages/MeetingRecording.vue'
import WatermarkFreeRecording from './pages/WatermarkFreeRecording.vue'
import FreeScreenRecorder from './pages/FreeScreenRecorder.vue'
import RecordingQualityFps from './pages/RecordingQualityFps.vue'
import RecordingLagFix from './pages/RecordingLagFix.vue'
import FaqView from './pages/FaqView.vue'
import PrivacyView from './pages/PrivacyView.vue'
import TermsView from './pages/TermsView.vue'

export const routes = [
  { path: '/', name: 'home', component: HomeView },
  { path: '/features', name: 'features', component: FeaturesView },
  { path: '/cloud-editing', name: 'cloud-editing', component: CloudEditingView },
  { path: '/download', name: 'download', component: DownloadView },
  { path: '/guides', name: 'guides', component: GuidesView },
  { path: '/guides/how-to-screen-record-windows', name: 'guide-record-windows', component: HowToScreenRecordWindows },
  { path: '/guides/screen-record-with-sound', name: 'guide-sound', component: ScreenRecordWithSound },
  { path: '/guides/screen-record-with-camera-facecam', name: 'guide-facecam', component: ScreenRecordWithCamera },
  { path: '/guides/record-edit-and-share', name: 'guide-edit-share', component: RecordEditAndShare },
  { path: '/guides/how-to-choose-screen-recorder', name: 'guide-choose', component: HowToChooseScreenRecorder },
  { path: '/guides/web-screen-recorder-without-install', name: 'guide-web-vs-desktop', component: WebRecorderCompare },
  { path: '/guides/self-media-screen-recording', name: 'guide-self-media', component: SelfMediaGuide },
  { path: '/guides/game-screen-recording', name: 'guide-game', component: GameScreenRecording },
  { path: '/guides/course-recording', name: 'guide-course', component: CourseRecording },
  { path: '/guides/meeting-recording', name: 'guide-meeting', component: MeetingRecording },
  { path: '/guides/watermark-free-screen-recording', name: 'guide-watermark-free', component: WatermarkFreeRecording },
  { path: '/guides/free-screen-recorder-windows', name: 'guide-free-recorder', component: FreeScreenRecorder },
  { path: '/guides/screen-recording-quality-fps', name: 'guide-quality-fps', component: RecordingQualityFps },
  { path: '/guides/screen-recording-lag-fix', name: 'guide-lag-fix', component: RecordingLagFix },
  { path: '/faq', name: 'faq', component: FaqView },
  { path: '/privacy', name: 'privacy', component: PrivacyView },
  { path: '/terms', name: 'terms', component: TermsView },
]
