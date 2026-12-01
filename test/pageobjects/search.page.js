import { $, $$} from '@wdio/globals'
import Page from './page.js'

class SearchPage extends Page {

    get casesButton() {
        return $('[data-testid="vert-nav-cases"]')
    }
    get searchInput() {
        return $('[data-testid="search-input"]')
    }
    get caseNames() {
    return $$('[role="gridcell"] button.fui-Link')
    }
    get clearButton() {
    return $('.fui-Input__contentAfter button')
    }
}

export default new SearchPage()
