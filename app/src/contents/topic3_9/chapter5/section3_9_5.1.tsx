import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function EuclideanDomains() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                第 5 章から第 7 章では、整数の算術（割り算、最大公約数、素因数分解）がどのような整域で成り立つかを調べます。出発点は割り算です。整数では「余りが割る数より小さい」割り算ができ、体上の多項式環では「余りの次数が割る式より小さい」割り算ができます。この節では、これらに共通する性質をもつ整域をユークリッド整域として定義します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">定義と基本例</h2>

            <p className="leading-relaxed">
                余りの「大きさ」を測る関数を 1 つ固定し、その関数について余りが小さくなる割り算を要求します。
            </p>

            <ContentBox type="definition" title="Definition 5.1-1 (ユークリッド整域)">
                <p>整域 <InlineMath math="D" /> に関数 <InlineMath math="\delta : D \setminus \{0\} \to \mathbb{Z}_{\geq 0}" /> が存在し、任意の <InlineMath math="a \in D" /> と <InlineMath math="b \in D \setminus \{0\}" /> について</p>
                <BlockMath math="a = qb + r, \quad r = 0 \ \text{または}\ \delta(r) < \delta(b)" />
                <p>を満たす <InlineMath math="q, r \in D" /> が存在するとき、<InlineMath math="D" /> を<b>ユークリッド整域</b>（Euclidean domain、ED）といい、<InlineMath math="\delta" /> を<b>ユークリッド関数</b>（Euclidean function）という。<InlineMath math="q, r" /> の一意性は要求しない。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 5.1-1 (<InlineMath math="\mathbb{Z}" /> はユークリッド整域)</span>}>
                <p><InlineMath math="\mathbb{Z}" /> は <InlineMath math="\delta(n) = |n|" /> で ED である。実際 <InlineMath math="b \neq 0" /> について、<InlineMath math="a = qb + r" />、<InlineMath math="0 \leq r < |b|" /> となる整数が存在する（整数論の除法の定理）。</p>
                <p className="mt-2">定義は余りの一意性を要求しない。たとえば <InlineMath math="a = 7" />、<InlineMath math="b = 3" /> では</p>
                <BlockMath math="7 = 2 \cdot 3 + 1 = 3 \cdot 3 + (-2)" />
                <p>であり、<InlineMath math="|1| < 3" />、<InlineMath math="|-2| < 3" /> なので、どちらの組 <InlineMath math="(q, r) = (2, 1), (3, -2)" /> も定義の条件を満たす。</p>
            </ContentBox>

            <p className="leading-relaxed">
                体上の多項式環も、次数をユークリッド関数として ED になります。ここで「体上」という仮定が大切です。割る式の最高次係数で割り算できないと、最高次の項を消す操作が進まないからです。たとえば <InlineMath math="\mathbb{Z}[x]" /> で <InlineMath math="x" /> を <InlineMath math="2x" /> で割ろうとすると、商の係数に <InlineMath math="1/2" /> が必要になり、<InlineMath math="\mathbb{Z}[x]" /> の中では割り算が完了しません。
            </p>

            <ContentBox type="proposition" title={<span>Proposition 5.1-1 (<InlineMath math="F[x]" /> はユークリッド整域)</span>}>
                <p>体 <InlineMath math="F" /> 上の多項式環 <InlineMath math="F[x]" /> は、<InlineMath math="\delta(f) = \deg f" /> をユークリッド関数とするユークリッド整域である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="F" /> は整域なので <InlineMath math="F[x]" /> は整域である（Theorem 4.1-1）。<InlineMath math="g \neq 0" /> の最高次係数は体 <InlineMath math="F" /> の <InlineMath math="0" /> でない元なので単元である。除法の原理（Theorem 4.1-2）より <InlineMath math="f = qg + r" />、<InlineMath math="\deg r < \deg g" /> となる <InlineMath math="q, r" /> が存在する。<InlineMath math="r \neq 0" /> なら <InlineMath math="\delta(r) = \deg r < \deg g = \delta(g)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                係数に分数が現れる割り算の例を見ます。割る式 <InlineMath math="2x + 1" /> の最高次係数 <InlineMath math="2" /> が <InlineMath math="\mathbb{Q}" /> では可逆なので、商の係数に <InlineMath math="1/2" /> や <InlineMath math="1/4" /> が現れても問題ありません。
            </p>

            <ContentBox type="example" title={<span>Example 5.1-2 (<InlineMath math="\mathbb{Q}[x]" /> での割り算)</span>}>
                <p><InlineMath math="\mathbb{Q}[x]" /> で <InlineMath math="x^3 + 1" /> を <InlineMath math="2x + 1" /> で割る。最高次の項を順に消すと</p>
                <BlockMath math="x^3 + 1 = \Bigl(\frac{1}{2}x^2 - \frac{1}{4}x + \frac{1}{8}\Bigr)(2x + 1) + \frac{7}{8}" />
                <p>となり、余り <InlineMath math="7/8" /> の次数 <InlineMath math="0" /> は <InlineMath math="\deg(2x + 1) = 1" /> より小さい。商の係数に分数が現れるので、この割り算は <InlineMath math="\mathbb{Z}[x]" /> の中ではできない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ユークリッド関数と単元</h2>

            <p className="leading-relaxed">
                <InlineMath math="\mathbb{Z}" /> の <InlineMath math="|\cdot|" /> や <InlineMath math="F[x]" /> の <InlineMath math="\deg" /> は、さらに <InlineMath math="\delta(a) \leq \delta(ab)" /> という性質をもちます。この性質があると、ユークリッド関数で単元を判定できます。
            </p>

            <ContentBox type="proposition" title="Proposition 5.1-2 (ユークリッド関数による単元の判定)">
                <p>ユークリッド整域 <InlineMath math="D" /> のユークリッド関数 <InlineMath math="\delta" /> が、<InlineMath math="0" /> でない任意の <InlineMath math="a, b" /> について <InlineMath math="\delta(a) \leq \delta(ab)" /> を満たすとする。このとき、<InlineMath math="u \neq 0" /> が単元であることと <InlineMath math="\delta(u) = \delta(1)" /> は同値である。また <InlineMath math="\delta(1)" /> は <InlineMath math="\delta" /> の最小値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>任意の <InlineMath math="a \neq 0" /> について <InlineMath math="\delta(1) \leq \delta(1 \cdot a) = \delta(a)" /> なので、<InlineMath math="\delta(1)" /> は最小値である。<InlineMath math="u" /> が単元なら <InlineMath math="\delta(u) \leq \delta(uu^{-1}) = \delta(1)" /> であり、最小性から <InlineMath math="\delta(u) = \delta(1)" /> である。</p>
                <p className="mt-2">逆に <InlineMath math="\delta(u) = \delta(1)" /> とし、<InlineMath math="1" /> を <InlineMath math="u" /> で割って <InlineMath math="1 = qu + r" /> とする。<InlineMath math="r \neq 0" /> なら <InlineMath math="\delta(r) < \delta(u) = \delta(1)" /> となり最小性に反するので、<InlineMath math="r = 0" />、すなわち <InlineMath math="qu = 1" /> である。よって <InlineMath math="u" /> は単元である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                既知の単元群と比べてみます。
            </p>

            <ContentBox type="example" title="Example 5.1-3 (単元の確認)">
                <p><InlineMath math="\mathbb{Z}" /> では <InlineMath math="|ab| = |a||b| \geq |a|" />（<InlineMath math="b \neq 0" />）なので Proposition 5.1-2 が使え、単元は <InlineMath math="|u| = 1" />、すなわち <InlineMath math="\pm 1" /> である。<InlineMath math="F[x]" /> では <InlineMath math="\deg(fg) = \deg f + \deg g \geq \deg f" /> なので、単元は次数 <InlineMath math="0" />、すなわち <InlineMath math="0" /> でない定数である。これは Theorem 4.1-1 (3) と一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                すべての整域が ED になるわけではありません。ED であることを示すには、うまいユークリッド関数を1つ見つければ十分です。しかし ED でないことを示すには、どんな関数を選んでも割り算がうまくいかないことを示す必要があり、一般には難しくなります。そこで、ED が必ずもつ性質（次章の「すべてのイデアルが主イデアル」など）が成り立たないことを示す、という間接的な方法を使います。
            </p>

            <ContentBox type="remark" title="ユークリッド整域でない整域">
                <p><InlineMath math="\mathbb{Z}[x]" /> はどのような関数をとってもユークリッド整域になりません。§6.2 で ED はすべてのイデアルが主イデアルであることを示しますが、<InlineMath math="\mathbb{Z}[x]" /> のイデアル <InlineMath math="(2, x)" /> は主イデアルでないからです（Example 2.2-2）。また、すべてのイデアルが主イデアルであるにもかかわらず ED でない整域として、<InlineMath math="\mathbb{Z}[(1 + \sqrt{-19})/2]" /> が知られています（§7.5）。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節の内容をまとめます。
            </p>

            <ContentBox type="note" title="§5.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ユークリッド整域は、ユークリッド関数 <InlineMath math="\delta" /> について余りが小さくなる割り算ができる整域である。</li>
                    <li><InlineMath math="\mathbb{Z}" />（<InlineMath math="\delta = |\cdot|" />）と体上の多項式環 <InlineMath math="F[x]" />（<InlineMath math="\delta = \deg" />）は ED である。</li>
                    <li>商と余りは一意とは限らない。</li>
                    <li><InlineMath math="\delta(a) \leq \delta(ab)" /> を満たす ED では、単元は <InlineMath math="\delta" /> が最小値 <InlineMath math="\delta(1)" /> をとる元である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
