import {
  back2top,
  loadTooptip,
  modeWatcher,
  readingTools,
  sidePanes
} from '../components';

export function basic() {
  modeWatcher();
  readingTools();
  sidePanes();
  back2top();
  loadTooptip();
}
