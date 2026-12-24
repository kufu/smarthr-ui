const rule = require('../rules/a11y-heading-in-sectioning-content');
const RuleTester = require('eslint').RuleTester;

const ruleTester = new RuleTester({
  languageOptions: {
    parserOptions: {
      ecmaFeatures: {
        jsx: true,
      },
    },
  },
})

const lowerMessage = `smarthr-ui/Headingと紐づく内容の範囲（アウトライン）が曖昧になっています。
 - 詳細: https://github.com/kufu/smarthr-ui/tree/master/packages/smarthr-ui/eslint/rules/a11y-heading-in-sectioning-content
 - smarthr-uiのArticle, Aside, Nav, SectionのいずれかでHeadingコンポーネントと内容をラップしてHeadingに対応する範囲を明確に指定してください。`
const message = `${lowerMessage}
 - Headingをh1にしたい場合(機能名、ページ名などこのページ内でもっとも重要な見出しの場合)、smarthr-ui/PageHeadingを利用してください。その場合はSectionなどでアウトラインを示す必要はありません。`
const pageMessage = `smarthr-ui/PageHeading が同一ファイル内に複数存在しています。PageHeadingはh1タグを出力するため最も重要な見出しにのみ利用してください。
 - 詳細: https://github.com/kufu/smarthr-ui/tree/master/packages/smarthr-ui/eslint/rules/a11y-heading-in-sectioning-content`
const pageInSectionMessage = `smarthr-ui/PageHeadingはsmarthr-uiのArticle, Aside, Nav, Sectionで囲まないでください。囲んでしまうとページ全体の見出しではなくなってしまいます。
 - 詳細: https://github.com/kufu/smarthr-ui/tree/master/packages/smarthr-ui/eslint/rules/a11y-heading-in-sectioning-content`
const noTagAttrMessage = `tag属性、unrecommendedTag属性を指定せず、smarthr-uiのArticle, Aside, Nav, Sectionのいずれかの自動レベル計算に任せるよう、tag属性、unrecommendedTag属性を削除してください。
 - 詳細: https://github.com/kufu/smarthr-ui/tree/master/packages/smarthr-ui/eslint/rules/a11y-heading-in-sectioning-content
 - tag属性、unrecommendedTag属性を指定することで意図しないレベルに固定されてしまう可能性があります。`
const notHaveHeadingMessage = (elementName, isNav) => `${elementName} はHeading要素を含んでいません。
 - 詳細: https://github.com/kufu/smarthr-ui/tree/master/packages/smarthr-ui/eslint/rules/a11y-heading-in-sectioning-content
 - SectioningContentはHeadingを含むようにマークアップする必要があります
 - ${elementName}に設定しているいずれかの属性がHeading，もしくはHeadingのテキストに該当する場合、その属性の名称を /^(heading|title)$/ にマッチする名称に変更してください
 - Headingにするべき適切な文字列が存在しない場合、 ${elementName} は削除するか、SectioningContentではない要素に差し替えてください${isNav ? `
 - nav要素の場合、aria-label、もしくはaria-labelledby属性を設定し、どんなナビゲーションなのかがわかる名称を設定してください` : ''}`
const notHaveHeadingLayoutMessage = (elementName, attrName, tagName) => `<${elementName} ${attrName}="${tagName}"> はHeading要素を含んでいません。
 - 詳細: https://github.com/kufu/smarthr-ui/tree/master/packages/smarthr-ui/eslint/rules/a11y-heading-in-sectioning-content
 - SectioningContentはHeadingを含むようにマークアップする必要があります
 - Headingにするべき適切な文字列が存在しない場合、 ${attrName}="${tagName}"を削除、もしくは別の要素に変更してください${tagName === 'nav' ? `
 - nav要素の場合、aria-label、もしくはaria-labelledby属性を設定し、どんなナビゲーションなのかがわかる名称を設定してください` : ''}`

ruleTester.run('a11y-heading-in-sectioning-content', rule, {
  valid: [
    { code: '<PageHeading>hoge</PageHeading>' },
    // 値のない属性や想定外の構文でも、例外にならない
    { code: "const StyledDiv = styled['div']``" },
    { code: 'const StyledAny = styled[tagName]``' },
    { code: '<Section><Heading>hoge</Heading>{() => { return }}</Section>' },
    { code: '<DraggableArea header={<Heading>hoge</Heading>}>abc</DraggableArea>' },
    { code: '<ModelessDialog header={<Heading>hoge</Heading>}>abc</ModelessDialog>' },
    { code: '<Section><Heading>hoge</Heading></Section>' },
    { code: '<FugaSection heading={<Heading>hoge</Heading>}>abc</FugaSection>' },
    { code: '<FugaSection heading="hoge">abc</FugaSection>' },
    { code: '<FugaSection title="hoge">abc</FugaSection>' },
    { code: '<><Section><Heading>hoge</Heading></Section><Section><Heading>fuga</Heading></Section></>' },
    { code: 'const HogeHeading = () => <FugaHeading anyArg={abc}>hoge</FugaHeading>' },
    { code: 'export const HogeHeading = () => <FugaHeading anyArg={abc}>hoge</FugaHeading>' },
    { code: 'function FugaHeading() { return <PiyoHeading anyArg={abc}>hoge</PiyoHeading> }' },
    { code: 'export function FugaHeading() { return <PiyoHeading anyArg={abc}>hoge</PiyoHeading> }' },
    { code: '<Center as="section"><div><Heading>hoge</Heading></div></Center>' },
    { code: '<Cluster as="section"><div><Heading>hoge</Heading></div></Cluster>' },
    { code: '<Reel as="aside"><div><Heading>hoge</Heading></div></Reel>' },
    { code: '<Stack as="section"><div><Heading>hoge</Heading></div></Stack>' },
    { code: '<Scroller as="section"><div><Heading>hoge</Heading></div></Scroller>' },
    { code: '<HogeCenter forwardedAs="section"><div><Heading>hoge</Heading></div></HogeCenter>' },
    { code: '<HogeCluster forwardedAs="section"><div><Heading>hoge</Heading></div></HogeCluster>' },
    { code: '<HogeReel forwardedAs="aside"><div><Heading>hoge</Heading></div></HogeReel>' },
    { code: '<HogeStack forwardedAs="section"><div><Heading>hoge</Heading></div></HogeStack>' },
    { code: '<HogeScroller forwardedAs="section"><div><Heading>hoge</Heading></div></HogeScroller>' },
    { code: '<HogeBase as="aside"><Heading>hoge</Heading></HogeBase>' },
    { code: '<HogeBaseColumn forwardedAs="nav"><Heading>hoge</Heading></HogeBaseColumn>' },
    { code: '<HogeGroupbox forwardedAs="nav"><Heading>hoge</Heading></HogeGroupbox>' },
    { code: '<Panel as="section"><Heading>hoge</Heading></Panel>' },
    { code: '<HogeNav aria-label="any"><Any /></HogeNav>' },
    { code: '<HogeNav aria-labelledby="any"><Any /></HogeNav>' },
    // Layout系コンポーネントにas="nav"、forwardedAs="nav"が指定されている場合もNavと同様にaria-labelを許容する
    { code: '<Stack as="nav" aria-label={label}><Any /></Stack>' },
    { code: '<HogeCluster forwardedAs="nav" aria-labelledby={id}><Any /></HogeCluster>' },
    // aria-labelledbyが指定されている場合はNav以外のSectioningContentでも許容する
    { code: '<Section aria-labelledby={id}><Any /></Section>' },
    { code: '<HogeArticle aria-labelledby="any"><Any /></HogeArticle>' },
    { code: '<Aside aria-labelledby={id}><Any /></Aside>' },
    { code: '<Stack as="section" aria-labelledby={id}><Any /></Stack>' },
  ],
  invalid: [
    { code: 'const StyledArticle = styled.article``', errors: [ { message: `"article"を利用せず、smarthr-ui/Articleを拡張してください。Headingのレベルが自動計算されるようになります。(例: "styled.article" -> "styled(Article)")` } ] },
    { code: 'const StyledAside = styled.aside``', errors: [ { message: `"aside"を利用せず、smarthr-ui/Asideを拡張してください。Headingのレベルが自動計算されるようになります。(例: "styled.aside" -> "styled(Aside)")` } ] },
    { code: 'const StyledNav = styled.nav``', errors: [ { message: `"nav"を利用せず、smarthr-ui/Navを拡張してください。Headingのレベルが自動計算されるようになります。(例: "styled.nav" -> "styled(Nav)")` } ] },
    { code: 'const StyledSection = styled.section``', errors: [ { message: `"section"を利用せず、smarthr-ui/Sectionを拡張してください。Headingのレベルが自動計算されるようになります。(例: "styled.section" -> "styled(Section)")` } ] },
    { code: '<><PageHeading>hoge</PageHeading><PageHeading>fuga</PageHeading></>', errors: [ { message: pageMessage } ] },
    { code: '<Heading>hoge</Heading>', errors: [ { message } ] },
    { code: '<><Heading>hoge</Heading><Heading>fuga</Heading></>', errors: [ { message }, { message } ] },
    { code: 'const Hoge = () => <FugaHeading anyArg={abc}>hoge</FugaHeading>', errors: [ { message } ] },
    { code: '<Section><Heading>hoge</Heading><Heading>fuga</Heading></Section>', errors: [ { message: lowerMessage } ] },
    { code: '<Section><PageHeading>hoge</PageHeading></Section>', errors: [ { message: pageInSectionMessage } ] },
    { code: '<Section><Heading tag="h2">hoge</Heading></Section>', errors: [ { message: noTagAttrMessage } ] },
    // 値のない属性や想定外の構文でも、例外にならない
    { code: '<Section><Heading tag>hoge</Heading></Section>', errors: [ { message: noTagAttrMessage } ] },
    { code: '<Stack as><Heading>hoge</Heading></Stack>', errors: [ { message } ] },
    { code: "const StyledSection = styled['section']``", errors: [ { message: `"section"を利用せず、smarthr-ui/Sectionを拡張してください。Headingのレベルが自動計算されるようになります。(例: "styled.section" -> "styled(Section)")` } ] },
    { code: '<Section>{() => { return }}</Section>', errors: [ { message: notHaveHeadingMessage('Section') } ] },
    { code: '<Section><Heading unrecommendedTag="h2">hoge</Heading></Section>', errors: [ { message: noTagAttrMessage } ] },
    { code: '<Section></Section>', errors: [ { message: notHaveHeadingMessage('Section') } ] },
    { code: '<Aside><HogeSection></HogeSection></Aside>', errors: [ { message: notHaveHeadingMessage('Aside') }, { message: notHaveHeadingMessage('HogeSection') } ] },
    { code: '<Aside any="hoge"><HogeSection><Heading /></HogeSection></Aside>', errors: [ { message: notHaveHeadingMessage('Aside') } ] },
    { code: '<HogeNav><Any /></HogeNav>', errors: [ { message: notHaveHeadingMessage('HogeNav', true) } ] },
    { code: '<HogeNav aria-diabled="true"><Any /></HogeNav>', errors: [ { message: notHaveHeadingMessage('HogeNav', true) } ] },
    { code: '<Stack as="nav"><Any /></Stack>', errors: [ { message: notHaveHeadingLayoutMessage('Stack', 'as', 'nav') } ] },
    { code: '<HogeCluster forwardedAs="nav" aria-diabled="true"><Any /></HogeCluster>', errors: [ { message: notHaveHeadingLayoutMessage('HogeCluster', 'forwardedAs', 'nav') } ] },
    // nav以外はaria-labelが指定されていても許容しない
    { code: '<Section aria-label={label}><Any /></Section>', errors: [ { message: notHaveHeadingMessage('Section') } ] },
    { code: '<Stack as="section" aria-label={label}><Any /></Stack>', errors: [ { message: notHaveHeadingLayoutMessage('Stack', 'as', 'section') } ] },
    // Layout系コンポーネントのtitle属性はHeadingの代わりにならないため許容しない
    { code: '<Stack as="nav" title="any"><Any /></Stack>', errors: [ { message: notHaveHeadingLayoutMessage('Stack', 'as', 'nav') } ] },
  ],
});
