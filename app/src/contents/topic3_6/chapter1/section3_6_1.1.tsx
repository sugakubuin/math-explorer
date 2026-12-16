import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function FunctionalsAndVariationalProblems() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                2 点を結ぶ最も短い曲線はどれか、重力のもとで最も速く滑り降りる斜面の形は何か、針金の枠に張った石鹸膜はどんな曲面になるか。これらはいずれも、曲線や曲面という「関数」を一つ選ぶたびに長さや時間や面積という「数」が決まり、その数を最小にする関数を探す問題です。このような問題を扱う数学が変分法です。この節では、関数に数を対応させる写像（汎関数）を定義し、代表的な変分問題を定式化します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">汎関数の定義</h2>

            <p className="leading-relaxed">
                これまでの微積分では、数を入力して数を返す関数を扱ってきました。変分法では入力そのものが関数になるので、新しい名前を用意します。
            </p>

            <ContentBox type="definition" title="Definition 1.1-1 (汎関数)">
                <p>関数からなる集合 <InlineMath math="\mathcal{A}" /> から実数全体への写像 <InlineMath math="J : \mathcal{A} \to \mathbb{R}" /> を<b>汎関数（functional）</b>という。<InlineMath math="u \in \mathcal{A}" /> での値を、変数が関数であることを強調して <InlineMath math="J[u]" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-1 (弧長汎関数)">
                <p>区間 <InlineMath math="[a, b]" /> 上の <InlineMath math="C^1" /> 級関数 <InlineMath math="u" /> のグラフの長さは</p>
                <BlockMath math="J[u] = \int_a^b \sqrt{1 + u'(x)^2}\,dx" />
                <p>である。<InlineMath math="[0, 1]" /> 上で <InlineMath math="u = x" /> なら <InlineMath math="\displaystyle J[u] = \int_0^1\sqrt{2}\,dx = \sqrt{2} \approx 1.414" /> である。<InlineMath math="u = x^2" /> なら</p>
                <BlockMath math="\begin{aligned} J[u] &= \int_0^1\sqrt{1 + 4x^2}\,dx \\ &= \frac{\sqrt{5}}{2} + \frac{\sinh^{-1}2}{4} \approx 1.479 \end{aligned}" />
                <p>である。どちらのグラフも <InlineMath math="(0, 0)" /> と <InlineMath math="(1, 1)" /> を結ぶが、長さは異なる。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-2 (1 次元のディリクレ積分)">
                <p><InlineMath math="\displaystyle J[u] = \int_0^1 u'(x)^2\,dx" /> は、弦や膜の伸びによる弾性エネルギーの原型である（多次元版は Chapter 8 で扱う）。<InlineMath math="u = x" /> なら <InlineMath math="J[u] = 1" />、<InlineMath math="u = x^2" /> なら</p>
                <BlockMath math="J[u] = \int_0^1 4x^2\,dx = \frac{4}{3}" />
                <p>である。この汎関数でも、同じ端点を結ぶ 2 つの関数で値が異なる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                2 つの例はどちらも、<InlineMath math="u" /> とその導関数の式を積分した形をしています。この形は変分法の標準的な対象です。
            </p>

            <ContentBox type="remark" title="積分汎関数とラグランジアン">
                <p>本コースで扱う汎関数の多くは</p>
                <BlockMath math="J[u] = \int_a^b F(x, u(x), u'(x))\,dx" />
                <p>の形をしています。被積分関数 <InlineMath math="F(x, u, p)" /> を<b>ラグランジアン（Lagrangian）</b>と呼びます。弧長では <InlineMath math="F = \sqrt{1 + p^2}" />、ディリクレ積分では <InlineMath math="F = p^2" /> です。偏導関数は、<InlineMath math="p" /> に <InlineMath math="u'" /> を代入する前提で <InlineMath math="F_u" />、<InlineMath math="F_{u'}" /> と書きます。名前は解析力学のラグランジュに由来し、Chapter 5 で力学のラグランジアン <InlineMath math="T - V" /> と結びつきます。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">変分問題の設定</h2>

            <p className="leading-relaxed">
                汎関数が与えられたら、その値を最小にする関数を探すのが自然な問題です。
            </p>

            <ContentBox type="definition" title="Definition 1.1-2 (変分問題)">
                <p>汎関数 <InlineMath math="J : \mathcal{A} \to \mathbb{R}" /> について、すべての <InlineMath math="v \in \mathcal{A}" /> に対して <InlineMath math="J[u^*] \le J[v]" /> となる <InlineMath math="u^* \in \mathcal{A}" /> を <InlineMath math="J" /> の<b>最小点</b>という。不等号を逆にしたものを<b>最大点</b>という。最小点または最大点を求める問題を<b>変分問題（variational problem）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-3 (最短経路問題)">
                <p>2 点 <InlineMath math="(a, \alpha)" />、<InlineMath math="(b, \beta)" />（<InlineMath math="a < b" />）を結ぶグラフ曲線 <InlineMath math="y = u(x)" /> のうち、長さが最小のものを求める問題は、<InlineMath math="\mathcal{A} = \{u : u(a) = \alpha,\ u(b) = \beta\}" /> での弧長汎関数（Example 1.1-1）の最小化として定式化される。Example 1.1-1 の計算は、直線のほうが放物線より短いことを示している。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-4 (最速降下線問題)">
                <p>鉛直下向きに <InlineMath math="y" /> 軸をとり、原点から静かに放した質点が曲線 <InlineMath math="y = y(x)" /> に沿って摩擦なしに滑るとする。力学的エネルギーの保存 <InlineMath math="mv^2/2 = mgy" /> から速さは <InlineMath math="v = \sqrt{2gy}" /> である。曲線の微小な長さは <InlineMath math="ds = \sqrt{1 + y'^2}\,dx" /> なので、終点 <InlineMath math="x = x_1" /> までの所要時間は</p>
                <BlockMath math="T[y] = \int_0^{x_1}\frac{\sqrt{1 + y'^2}}{\sqrt{2gy}}\,dx" />
                <p>である。<InlineMath math="T" /> を最小にする曲線を<b>最速降下線</b>という（Chapter 2 で求める）。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-5 (最小回転面問題)">
                <p><InlineMath math="y = y(x) > 0" />（<InlineMath math="a \le x \le b" />）のグラフを <InlineMath math="x" /> 軸のまわりに回転してできる曲面の面積は、半径 <InlineMath math="y" /> の円周 <InlineMath math="2\pi y" /> に微小な長さ <InlineMath math="ds" /> を掛けて積分し</p>
                <BlockMath math="S[y] = 2\pi\int_a^b y\sqrt{1 + y'^2}\,dx" />
                <p>である。2 つの輪の間に張った石鹸膜は、この面積を最小にする形になる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                変分問題は、変数が関数であるという点を除けば、多変数関数の最小化と同じ構造をしています。この類似が以後の理論の指針になります。
            </p>

            <ContentBox type="remark" title="有限次元の最適化との比較">
                <p>関数 <InlineMath math="u" /> は各点 <InlineMath math="x" /> での値 <InlineMath math="u(x)" /> という無限個の変数の組と見なせるので、変分問題は無限個の変数についての最適化問題です。有限次元では最小点で勾配が 0 になりました。変分問題でこれに当たる条件は、Chapter 2 で導くオイラー＝ラグランジュ方程式という微分方程式になります。ただし無限次元では、最小点が存在しないこともあります（§1.2）。</p>
            </ContentBox>


            <p className="leading-relaxed">
                以上で「汎関数の定義と例」の説明を終えます。最後に、この節の要点を振り返っておきます。次の §1.2 では「許容関数のクラスと境界条件」を扱います。
            </p>

            <ContentBox type="note" title="§1.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>汎関数とは、関数の集合から実数への写像 <InlineMath math="J[u]" /> である。</li>
                    <li>弧長、ディリクレ積分、所要時間、回転面の面積はいずれも <InlineMath math="\int F(x, u, u')\,dx" /> の形の汎関数である。</li>
                    <li>変分問題とは、汎関数の最小点・最大点を求める問題である。</li>
                    <li>最短経路、最速降下線、最小回転面が古典的な変分問題の例である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
