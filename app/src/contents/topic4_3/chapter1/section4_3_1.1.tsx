import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig1_1_1 } from '../figures/Figures';

export default function OriginsOfEllipticIntegrals() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">楕円関数論の出発点は、楕円の弧長や振り子の周期を計算しようとすると現れる積分です。これらは、どれほど工夫しても初等関数では表せません。本節では、この積分がどこから生じるかを見て、表せない理由を説明します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">三角関数の置換で解ける積分と、どうしても解けない積分の境目はどこにあるのでしょうか。まず、幾何と力学の身近な問題が同じ形の積分に行き着くことを確かめます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">弧長と振り子</h2>
            <p className="leading-relaxed">楕円 <InlineMath math="x = a\sin\theta" />、<InlineMath math="y = b\cos\theta" />（<InlineMath math="a \ge b > 0" />）の弧長は</p>
            <BlockMath math="\int_0^{\varphi}\sqrt{a^2\cos^2\theta + b^2\sin^2\theta}\,d\theta" />
            <p className="leading-relaxed">です。<InlineMath math="k^2 = 1 - b^2/a^2" /> とおくと、被積分関数は <InlineMath math="a\sqrt{1 - k^2\sin^2\theta}" /> になります。<InlineMath math="x = \sin\theta" /> と置き換えると、平方根の中が4次式である積分になります。このような積分を、まとめて定義します。</p>

            <ContentBox type="definition" title="Definition 1.1-1 (楕円積分)">
                <p><InlineMath math="P" /> を重根をもたない3次または4次の多項式、<InlineMath math="R(x, y)" /> を2変数の有理関数とする。次の形の積分を<b>楕円積分（elliptic integral）</b>という。</p>
                <BlockMath math="\int R\bigl(x, \sqrt{P(x)}\bigr)\,dx" />
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-1 (レムニスケートの弧長)">
                <p>レムニスケート <InlineMath math="r^2 = \cos 2\theta" /> では、原点から距離 <InlineMath math="r" /> の点までの弧長は</p>
                <BlockMath math="s(r) = \int_0^r\frac{dt}{\sqrt{1 - t^4}}" />
                <p>である。これは <InlineMath math="P(t) = 1 - t^4" /> の楕円積分である。</p>
            </ContentBox>

            <Figure label="Figure 1.1-1" caption={<>レムニスケートと、原点から点 <InlineMath math="P" /> までの弧。</>}>
                <Fig1_1_1 />
            </Figure>
            <p className="leading-relaxed">力学にも同じ形の積分が現れます。長さ <InlineMath math="l" /> の振り子の振れ角 <InlineMath math="\theta" /> は <InlineMath math="\theta'' = -(g/l)\sin\theta" /> に従います。次の命題は、その周期を楕円積分で表します。</p>

            <ContentBox type="proposition" title="Proposition 1.1-1 (振り子の周期)">
                <p>最大の振れ角が <InlineMath math="\alpha \in (0, \pi)" /> のとき、<InlineMath math="k = \sin(\alpha/2)" /> とおくと、周期 <InlineMath math="T" /> は次で与えられる。</p>
                <BlockMath math="T = 4\sqrt{\frac{l}{g}}\int_0^{\pi/2}\frac{d\phi}{\sqrt{1 - k^2\sin^2\phi}}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>エネルギー保存より <InlineMath math="(\theta')^2 = (2g/l)(\cos\theta - \cos\alpha)" /> である。<InlineMath math="\theta" /> が <InlineMath math="0" /> から <InlineMath math="\alpha" /> まで動く時間が <InlineMath math="T/4" /> なので</p>
                <BlockMath math="\frac{T}{4} = \sqrt{\frac{l}{2g}}\int_0^{\alpha}\frac{d\theta}{\sqrt{\cos\theta - \cos\alpha}}" />
                <p>となる。<InlineMath math="\cos\theta - \cos\alpha = 2(k^2 - \sin^2(\theta/2))" /> である。<InlineMath math="\sin(\theta/2) = k\sin\phi" /> と置くと、<InlineMath math="d\theta = 2k\cos\phi\,d\phi/\sqrt{1 - k^2\sin^2\phi}" /> であり、代入すれば結論を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">振れが小さいときは <InlineMath math="k \approx 0" /> で、積分は <InlineMath math="\pi/2" /> に近づき、高校物理の公式 <InlineMath math="2\pi\sqrt{l/g}" /> が現れます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">初等関数で表せない理由</h2>
            <p className="leading-relaxed">まず、平方根の中が2次以下なら、積分は必ず初等的に計算できることを確認します。</p>

            <ContentBox type="proposition" title="Proposition 1.1-2 (2次式の場合)">
                <p><InlineMath math="P" /> が次数2以下の多項式なら、<InlineMath math="R(x, \sqrt{P(x)})" /> の原始関数は初等関数である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="y^2 = P(x)" /> は2次曲線である。曲線上の1点 <InlineMath math="(x_0, y_0)" /> を通る傾き <InlineMath math="t" /> の直線は、曲線ともう1点で交わる。<InlineMath math="x" /> に関する2次方程式の一方の解が <InlineMath math="x_0" /> なので、他方の解 <InlineMath math="x" /> と <InlineMath math="y = y_0 + t(x - x_0)" /> は <InlineMath math="t" /> の有理関数である。この置換で、積分は <InlineMath math="t" /> の有理関数の積分になる。有理関数の原始関数は、部分分数分解により有理関数と対数と逆正接で表せる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">3次以上ではこの方法が使えません。曲線 <InlineMath math="y^2 = P(x)" /> が有理関数でパラメータ表示できないからです。表せないことの証明には、初等的な原始関数の形を定める次の定理を使います。</p>

            <ContentBox type="theorem" title="Theorem 1.1-1 (リウヴィルの初等積分定理)">
                <p><InlineMath math="F" /> を定数体が <InlineMath math="\mathbb{C}" /> の関数体（微分で閉じた体）とし、<InlineMath math="f \in F" /> が初等関数の原始関数をもつとする。このとき <InlineMath math="v_0, v_1, \ldots, v_n \in F" /> と定数 <InlineMath math="c_1, \ldots, c_n" /> が存在して次が成り立つ。</p>
                <BlockMath math="f = v_0' + \sum_{i=1}^n c_i\,\frac{v_i'}{v_i}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>概略を述べる。初等関数は、<InlineMath math="F" /> に代数的な元、指数関数、対数関数を順に添加して得られる体に属する。原始関数がそのような塔の上にあるとして、塔の長さに関する帰納法を使う。最上段が指数関数や代数関数なら、微分して現れる項を比較すると、それらは原始関数に本質的には現れないことがわかる。対数関数は定数係数の1次の形でだけ現れる。これが右辺の形である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">つまり、原始関数に新しく現れてよいのは対数だけです。この制約を、曲線の上の微分形式の性質と組み合わせます。</p>

            <ContentBox type="theorem" title="Theorem 1.1-2 (非初等性)">
                <p><InlineMath math="P" /> を重根をもたない3次または4次の多項式とすると、<InlineMath math="1/\sqrt{P(x)}" /> の原始関数は初等関数でない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="y^2 = P(x)" /> をコンパクト化したリーマン面を <InlineMath math="X" /> とする。4-2 複素解析II の Theorem 3.5-3 より <InlineMath math="X" /> の種数は <InlineMath math="1" /> で、<InlineMath math="\omega = dx/y" /> は <InlineMath math="0" /> でない正則1形式である。原始関数が初等関数なら、Theorem 1.1-1 より <InlineMath math="X" /> の有理型関数 <InlineMath math="v_i" /> を用いて</p>
                <BlockMath math="\omega = dv_0 + \sum_{i=1}^n c_i\,\frac{dv_i}{v_i}" />
                <p>と書ける。<InlineMath math="c_i" /> は有理数体上1次独立にとれる。各点 <InlineMath math="p" /> で両辺の留数を比べると <InlineMath math="\displaystyle \sum_i c_i\,\mathrm{ord}_p v_i = 0" /> なので、すべての <InlineMath math="\mathrm{ord}_p v_i" /> は <InlineMath math="0" /> である。4-2 複素解析II の Theorem 3.3-1 より <InlineMath math="v_i" /> は定数となる。すると <InlineMath math="\omega = dv_0" /> で、<InlineMath math="\omega" /> が正則だから <InlineMath math="v_0" /> は極をもたず定数である。よって <InlineMath math="\omega = 0" /> となり矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">ただし、楕円積分がいつも非初等的であるわけではありません。分子によっては、初等関数になります。</p>

            <ContentBox type="example" title="Example 1.1-2 (初等的になる場合)">
                <p>次の積分は <InlineMath math="u = x^2" /> の置換で計算できる。</p>
                <BlockMath math="\int\frac{x\,dx}{\sqrt{1 - x^4}} = \frac12\arcsin x^2" />
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="曲線の種数という見方">
                <p>Theorem 1.1-2 の証明で効いたのは、曲線の種数が <InlineMath math="1" /> であることでした。種数 <InlineMath math="0" /> の曲線は有理関数でパラメータ表示でき、積分は初等的です。種数が <InlineMath math="1" /> 以上になると、零点も極ももたない、または極をもたない微分形式が現れ、新しい超越関数が必要になります。積分の難しさは、曲線の形で決まるのです。</p>
            </ContentBox>
            <p className="leading-relaxed">楕円積分は、計算の失敗から生まれたのではなく、新しい関数の入口でした。次節では、無数にある楕円積分を少数の基本形に整理します。</p>

            <ContentBox type="note" title="§1.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>弧長や振り子の周期から、3次・4次式の平方根を含む楕円積分が現れる（Definition 1.1-1、Proposition 1.1-1）。</li>
                    <li>平方根の中が2次以下なら、積分は初等的である（Proposition 1.1-2）。</li>
                    <li><InlineMath math="dx/\sqrt{P(x)}" /> の原始関数は初等関数でない（Theorem 1.1-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
