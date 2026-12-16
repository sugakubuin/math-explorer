import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function RationalMapsAndPeriodicPoints() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">最後の章では、複素平面（リーマン球面）上の正則写像の反復を調べます。実の力学系では、複雑な構造が数値計算で見えてきましたが、複素の場合、正則性が強い拘束を与えるので、精密な理論が得られます。本節では、有理写像の定義と、周期点の乗数による分類を述べて、吸引的な不動点の近くでの線形化（ケーニヒスの定理）を証明します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">有理写像</h2>

            <p className="leading-relaxed">多項式は、<InlineMath math="\infty" /> を <InlineMath math="\infty" /> に写すことで、リーマン球面全体の写像に延長できます。分母に多項式を許した場合も、分母が <InlineMath math="0" /> になる点を <InlineMath math="\infty" /> に写すことで、球面全体の写像が得られます。</p>

            <ContentBox type="definition" title="Definition 9.1-1 (有理写像と次数)">
                <p>互いに素な多項式 <InlineMath math="P,Q" /> により、<InlineMath math="R(z) = P(z)/Q(z)" /> と表される写像を<b>有理写像（rational map）</b>といい、リーマン球面 <InlineMath math="\hat{\mathbb{C}} = \mathbb{C}\cup\{\infty\}" /> からそれ自身への正則写像と考える。<InlineMath math="d = \max(\deg P,\deg Q)" /> を <InlineMath math="R" /> の<b>次数（degree）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 9.1-1 (有理写像の例)">
                <p>多項式 <InlineMath math="R(z) = z^2+c" /> は、<InlineMath math="Q = 1" /> で、次数 <InlineMath math="2" /> の有理写像で、<InlineMath math="R(\infty) = \infty" /> である。<InlineMath math="R(z) = z+1/z" /> は、次数 <InlineMath math="2" /> で、<InlineMath math="R(0) = R(\infty) = \infty" /> である。メビウス変換 <InlineMath math="(az+b)/(cz+d)" /> は、次数 <InlineMath math="1" /> の有理写像である。</p>
            </ContentBox>
            <p className="leading-relaxed">次数は、写像が各点を何回覆うかを表します。</p>

            <ContentBox type="proposition" title="Proposition 9.1-1 (次数と原像の個数)">
                <p>次数 <InlineMath math="d" /> の有理写像 <InlineMath math="R" /> について、任意の <InlineMath math="w\in\hat{\mathbb{C}}" /> の原像は、重複度を込めて、ちょうど <InlineMath math="d" /> 個である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof (概略)">
                <p><InlineMath math="w\in\mathbb{C}" /> の原像（有限の値）は、多項式 <InlineMath math="P(z)-wQ(z)" /> の根で、<InlineMath math="P,Q" /> が互いに素なので、<InlineMath math="Q" /> の根でない。この多項式の次数が <InlineMath math="d" /> であれば、重複度を込めて <InlineMath math="d" /> 個の根をもつ。次数が <InlineMath math="d" /> より小さい場合は、<InlineMath math="z = \infty" /> が、<InlineMath math="d" /> から次数を引いた重複度の原像となり、合計が <InlineMath math="d" /> である。<InlineMath math="w = \infty" /> も、<InlineMath math="Q" /> の根と <InlineMath math="z = \infty" /> を同様に数えて、<InlineMath math="d" /> 個となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">周期点と乗数</h2>

            <p className="leading-relaxed">実の力学系では、不動点の安定性を、導関数の絶対値で判定しました。複素の場合も同じく、周期点での導関数の絶対値によって、近くの点が引き寄せられるか、遠ざけられるかが決まります。</p>

            <ContentBox type="definition" title="Definition 9.1-2 (周期点と乗数)">
                <p><InlineMath math="R^n(p) = p" /> となる最小の <InlineMath math="n\ge1" /> を周期とする点 <InlineMath math="p" /> を、<b>周期点（periodic point）</b>という。<InlineMath math="p\in\mathbb{C}" /> のとき、複素数 <InlineMath math="\lambda = (R^n)'(p)" /> を<b>乗数（multiplier）</b>という（<InlineMath math="p = \infty" /> のときは、座標 <InlineMath math="w = 1/z" /> で測る）。周期点は、<InlineMath math="|\lambda|" /> に応じて、次のように分類される。</p>
                <p><InlineMath math="\lambda = 0" /> のとき超吸引的、<InlineMath math="0<|\lambda|<1" /> のとき吸引的、<InlineMath math="|\lambda|>1" /> のとき反発的、<InlineMath math="|\lambda| = 1" /> のとき中立的である。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 9.1-2 (<InlineMath math="z^2" /> の不動点)</span>}>
                <p><InlineMath math="R(z) = z^2" /> の不動点は <InlineMath math="z = 0,1,\infty" /> である。<InlineMath math="z = 0" /> では <InlineMath math="R' = 2z = 0" /> で超吸引的、<InlineMath math="z = 1" /> では <InlineMath math="R'(1) = 2" /> で反発的、<InlineMath math="z = \infty" /> では、<InlineMath math="w = 1/z" /> の座標で写像が <InlineMath math="w\mapsto w^2" /> となり、乗数 <InlineMath math="0" /> で超吸引的である。</p>
            </ContentBox>

            <p className="leading-relaxed">不動点の個数について、次が成り立ちます。</p>

            <ContentBox type="proposition" title="Proposition 9.1-2 (不動点の個数)">
                <p>次数 <InlineMath math="d\ge1" /> の有理写像 <InlineMath math="R" /> は、<InlineMath math="\hat{\mathbb{C}}" /> に、重複度を込めてちょうど <InlineMath math="d+1" /> 個の不動点をもつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof (概略)">
                <p>不動点は有限個なので、球面のメビウス変換による座標変換で、<InlineMath math="\infty" /> が不動点でないとしてよい（座標変換で、不動点と重複度は変わらない）。このとき <InlineMath math="R(\infty)\ne\infty" /> で、<InlineMath math="R = P/Q" /> について <InlineMath math="\deg P\le\deg Q = d" /> である。不動点は <InlineMath math="P(z)-zQ(z) = 0" /> の根で、<InlineMath math="-zQ" /> の最高次の項が残るので、この多項式の次数は <InlineMath math="d+1" /> である。したがって、重複度を込めて <InlineMath math="d+1" /> 個の不動点がある。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">吸引的な不動点の近くの線形化</h2>
            <p className="leading-relaxed">複素1変数では、吸引的な不動点の近くで、写像は、乗数による掛け算と、局所的に共役になります。</p>

            <ContentBox type="theorem" title="Theorem 9.1-1 (ケーニヒスの線形化定理)">
                <p><InlineMath math="R" /> が <InlineMath math="0" /> の近傍で正則で、<InlineMath math="R(0) = 0" />、<InlineMath math="R'(0) = \lambda" />、<InlineMath math="0<|\lambda|<1" /> を満たすとする。このとき、<InlineMath math="0" /> の近傍で正則な単射 <InlineMath math="\varphi" /> で、次を満たすものが存在する。</p>
                <BlockMath math="\varphi(0) = 0,\quad\varphi'(0) = 1,\quad\varphi\circ R = \lambda\varphi" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="R(z) = \lambda z+O(z^2)" /> なので、定数 <InlineMath math="C" /> と <InlineMath math="r_0>0" /> があって、<InlineMath math="|z|\le r_0" /> で <InlineMath math="|R(z)-\lambda z|\le C|z|^2" /> である。<InlineMath math="|\lambda|<q<\sqrt{|\lambda|}" /> となる <InlineMath math="q" /> をとる（<InlineMath math="|\lambda|<\sqrt{|\lambda|}" /> による）。<InlineMath math="r\le r_0" /> を <InlineMath math="Cr\le q-|\lambda|" /> となるようにとると、<InlineMath math="|z|\le r" /> で <InlineMath math="|R(z)|\le q|z|" /> で、<InlineMath math="R" /> は円板 <InlineMath math="D_r" /> をそれ自身の内部に写し、<InlineMath math="|R^n(z)|\le q^n|z|" /> である。</p>
                <p><InlineMath math="\varphi_n = \lambda^{-n}R^n" /> とおく。<InlineMath math="D_r" /> 上で、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} |\varphi_{n+1}-\varphi_n| &= |\lambda|^{-n-1}\bigl|R(R^n)-\lambda R^n\bigr| \\ &\le |\lambda|^{-n-1}Cq^{2n}r^2 \end{aligned}" />
                <p><InlineMath math="q^2<|\lambda|" /> なので、右辺は等比級数で抑えられ、<InlineMath math="\varphi_n" /> は <InlineMath math="D_r" /> 上で一様収束し、極限 <InlineMath math="\varphi" /> は正則である（ワイエルシュトラスの定理）。<InlineMath math="\varphi_n'(0) = \lambda^{-n}\lambda^n = 1" /> なので、<InlineMath math="\varphi'(0) = 1" /> で、<InlineMath math="\varphi" /> は <InlineMath math="0" /> の近くで単射である。また、<InlineMath math="\varphi_n(R(z)) = \lambda\varphi_{n+1}(z)" /> の極限をとって、<InlineMath math="\varphi\circ R = \lambda\varphi" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">具体的な写像で、線形化を確かめます。</p>

            <ContentBox type="example" title="Example 9.1-3 (メビウス変換の線形化)">
                <p><InlineMath math="0<|\lambda|<1" /> に対し、<InlineMath math="R(z) = \dfrac{\lambda z}{1+(\lambda-1)z}" /> は、<InlineMath math="0" /> と <InlineMath math="1" /> を不動点にもち、<InlineMath math="R'(0) = \lambda" /> である。<InlineMath math="\varphi(z) = \dfrac{z}{1-z}" /> とおくと、<InlineMath math="1-R(z) = \dfrac{1-z}{1+(\lambda-1)z}" /> から、次が成り立つ。</p>
                <BlockMath math="\varphi(R(z)) = \frac{\lambda z}{1-z} = \lambda\varphi(z)" />
                <p>また、<InlineMath math="\varphi(0) = 0,\ \varphi'(0) = 1" /> なので、<InlineMath math="\varphi" /> は、Theorem 9.1-1 の線形化である。</p>
            </ContentBox>
            <p className="leading-relaxed">線形化により、吸引的な不動点の近くの力学が、完全に理解できます。</p>

            <ContentBox type="remark" title="中立的な不動点と線形化の問題">
                <p>吸引的な場合と対照的に、中立的な不動点（<InlineMath math="|\lambda| = 1" />）では、線形化できるかどうかが、乗数の数論的な性質に依存する、微妙な問題です。<InlineMath math="\lambda" /> が1の冪根（有理的に中立）なら、線形化はできず、近くに花弁状の構造（レオ・ファトゥの花）が現れます。<InlineMath math="\lambda = e^{2\pi i\theta}" /> で <InlineMath math="\theta" /> が無理数のとき、線形化できる（ジーゲル円板をもつ）かどうかは、<InlineMath math="\theta" /> の連分数展開の性質で決まります（ブリュノ条件）。実の力学系の、円周写像の回転数や、KAM理論の小分母問題と同じ構造です。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§9.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>有理写像は、リーマン球面上の正則写像で、次数 <InlineMath math="d" /> は、原像の個数を表し、不動点は重複度を込めて <InlineMath math="d+1" /> 個である（Definition 9.1-1、Proposition 9.1-1、Proposition 9.1-2）。</li>
                    <li>周期点は、乗数の大きさで、超吸引的・吸引的・反発的・中立的に分類される（Definition 9.1-2）。</li>
                    <li>吸引的な不動点の近くでは、写像は、乗数の掛け算と共役である（Theorem 9.1-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
