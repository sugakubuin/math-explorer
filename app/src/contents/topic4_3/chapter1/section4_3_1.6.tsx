import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function AGMAndLandenTransformation() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">ガウスは、2つの数の算術平均と幾何平均をくり返し取る操作が、楕円積分と直接結びつくことを発見しました。この結びつきは、完全楕円積分を非常に速く計算する方法を与えます。本節では、その証明とランデン変換を扱います。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">2つの正の数の平均には、足して2で割る方法と、掛けて平方根をとる方法があります。この2つを交互にではなく同時に繰り返すと、2つの数列は急速に同じ値に近づきます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">算術幾何平均</h2>

            <ContentBox type="definition" title="Definition 1.6-1 (算術幾何平均)">
                <p><InlineMath math="a \ge b > 0" /> に対し、<InlineMath math="a_0 = a" />、<InlineMath math="b_0 = b" /> から次で数列を定める。</p>
                <BlockMath math="a_{n+1} = \frac{a_n + b_n}{2}, \quad b_{n+1} = \sqrt{a_nb_n}" />
                <p>共通の極限を <InlineMath math="a, b" /> の<b>算術幾何平均（arithmetic-geometric mean, AGM）</b>といい、<InlineMath math="M(a, b)" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.6-1 (数値の例)">
                <p><InlineMath math="a = 1" />、<InlineMath math="b = 1/\sqrt2" /> では、<InlineMath math="(a_1, b_1) = (0.853553, 0.840896)" />、<InlineMath math="(a_2, b_2) = (0.847225, 0.847201)" /> で、3回目には <InlineMath math="0.847213" /> まで一致する。</p>
            </ContentBox>
            <p className="leading-relaxed">極限が存在して一致すること、そして収束が速いことを確認します。</p>

            <ContentBox type="proposition" title="Proposition 1.6-1 (2次収束)">
                <p><InlineMath math="a_n" /> と <InlineMath math="b_n" /> は共通の極限に収束し、次が成り立つ。</p>
                <BlockMath math="a_{n+1} - b_{n+1} \le \frac{(a_n - b_n)^2}{8b_n}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>相加相乗平均より <InlineMath math="b_n \le b_{n+1} \le a_{n+1} \le a_n" /> なので、両者は単調で有界であり収束する。また <InlineMath math="a_{n+1} - b_{n+1} = (\sqrt{a_n} - \sqrt{b_n})^2/2" /> である。<InlineMath math="\sqrt{a_n} - \sqrt{b_n} = (a_n - b_n)/(\sqrt{a_n} + \sqrt{b_n})" /> を代入すれば不等式を得る。不等式から差は <InlineMath math="0" /> に収束し、極限は一致する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">算術幾何平均が定まり、非常に速く収束することがわかりました。次に、この数が積分で表せることを示します。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">ガウスの公式</h2>
            <p className="leading-relaxed">次の積分は、算術平均と幾何平均に取り替えても値が変わりません。これがすべての鍵です。</p>

            <ContentBox type="theorem" title="Theorem 1.6-1 (ガウスの公式)">
                <p><InlineMath math="a \ge b > 0" /> に対して次が成り立つ。</p>
                <BlockMath math="\int_0^{\pi/2}\frac{d\theta}{\sqrt{a^2\cos^2\theta + b^2\sin^2\theta}} = \frac{\pi}{2M(a, b)}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>左辺を <InlineMath math="I(a, b)" /> とする。<InlineMath math="t = b\tan\theta" /> の置換により</p>
                <BlockMath math="I(a, b) = \frac12\int_{-\infty}^{\infty}\frac{dt}{\sqrt{(t^2 + a^2)(t^2 + b^2)}}" />
                <p>である。<InlineMath math="A = (a+b)/2" />、<InlineMath math="G = \sqrt{ab}" /> とする。<InlineMath math="t > 0" /> から <InlineMath math="s \in \mathbb{R}" /> への置換 <InlineMath math="s = (t - ab/t)/2" /> では</p>
                <BlockMath math="\begin{aligned} s^2 + G^2 &= \frac{(t^2 + ab)^2}{4t^2} \\ s^2 + A^2 &= \frac{(t^2 + a^2)(t^2 + b^2)}{4t^2} \end{aligned}" />
                <p>となる。これを代入すると <InlineMath math="I(A, G) = I(a, b)" /> を得る。くり返して <InlineMath math="I(a, b) = I(a_n, b_n)" /> であり、<InlineMath math="n \to \infty" /> とすると <InlineMath math="I(M, M) = \pi/(2M)" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed"><InlineMath math="a = 1" />、<InlineMath math="b = k'" /> とすると、左辺は <InlineMath math="K(k)" /> です。</p>

            <p className="leading-relaxed">右辺の算術幾何平均は、電卓でも数回の操作で求められます。積分を数値的に近似するより、はるかに効率的です。</p>

            <ContentBox type="corollary" title="Corollary 1.6-1 (完全楕円積分の表示)">
                <p><InlineMath math="0 \le k < 1" /> に対して次が成り立つ。</p>
                <BlockMath math="K(k) = \frac{\pi}{2M(1, k')}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 1.6-1 で <InlineMath math="a = 1" />、<InlineMath math="b = k'" /> とすると、<InlineMath math="\cos^2\theta + k'^2\sin^2\theta = 1 - k^2\sin^2\theta" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">数回の四則と平方根で、高い精度の値が得られます。</p>

            <ContentBox type="example" title="Example 1.6-2 (振り子の大振幅)">
                <p>振れ角が <InlineMath math="90^\circ" /> の振り子では <InlineMath math="k = k' = 1/\sqrt2" /> である。Example 1.6-1 より <InlineMath math="M \approx 0.847213" /> で、<InlineMath math="K \approx 1.854075" /> となる。周期は小振幅の値の <InlineMath math="1/M \approx 1.180" /> 倍である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ランデン変換</h2>
            <p className="leading-relaxed">Theorem 1.6-1 の証明の1段階を母数の言葉で書くと、母数を小さくする変換になります。</p>

            <p className="leading-relaxed">母数が小さいほど積分は簡単な値に近づくので、この変換は計算を易しい場合に帰着させる方法だといえます。</p>

            <ContentBox type="theorem" title="Theorem 1.6-2 (ランデン変換)">
                <p><InlineMath math="0 < k < 1" /> に対し <InlineMath math="k_1 = (1 - k')/(1 + k')" /> とおくと、<InlineMath math="k_1 < k" /> で次が成り立つ。</p>
                <BlockMath math="K(k) = (1 + k_1)\,K(k_1)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 1.6-1 の証明より <InlineMath math="K(k) = I(1, k') = I((1 + k')/2, \sqrt{k'})" /> である。<InlineMath math="I(\lambda a, \lambda b) = I(a, b)/\lambda" /> より</p>
                <BlockMath math="K(k) = \frac{2}{1 + k'}\,I\left(1, \frac{2\sqrt{k'}}{1 + k'}\right)" />
                <p>となる。第2引数を補母数とする母数は <InlineMath math="k_1" /> である。<InlineMath math="2/(1 + k') = 1 + k_1" /> だから結論を得る。<InlineMath math="k_1 = k^2/(1 + k')^2 < k" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">母数はくり返しのたびに2乗の速さで小さくなり、すぐに <InlineMath math="K(0) = \pi/2" /> に近づきます。</p>

            <ContentBox type="example" title="Example 1.6-3 (母数の減少)">
                <p><InlineMath math="k = 1/\sqrt2" /> では <InlineMath math="k_1 \approx 0.1716" />、次は <InlineMath math="k_2 \approx 0.0075" /> である。<InlineMath math="K \approx (1 + k_1)(1 + k_2)\pi/2 \approx 1.8540" /> となり、2回で4桁が合う。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="円周率の計算">
                <p>Corollary 1.6-1 をルジャンドルの関係式（Theorem 1.2-3）と組み合わせると、円周率を AGM で表す公式が得られます。ブレント＝サラミンの算法と呼ばれ、反復のたびに正しい桁数がほぼ2倍になります。200年前のガウスの発見が、現代の高精度計算に使われています。</p>
            </ContentBox>
            <p className="leading-relaxed">反復計算という素朴な手続きが、超越的な積分の値を高速に与えます。母数を小さくする変換は、楕円関数の理論の中で繰り返し現れます。</p>

            <ContentBox type="note" title="§1.6 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>算術幾何平均の反復は2次収束する（Definition 1.6-1、Proposition 1.6-1）。</li>
                    <li>第一種完全楕円積分は <InlineMath math="K(k) = \pi/(2M(1, k'))" /> と表せる（Theorem 1.6-1、Corollary 1.6-1）。</li>
                    <li>ランデン変換は母数を急速に小さくする（Theorem 1.6-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
