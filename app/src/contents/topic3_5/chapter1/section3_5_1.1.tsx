import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function PowerSeriesSolutionsAtOrdinaryPoints() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                定数係数の線形方程式は、指数関数を使って解けます。係数が変数 <InlineMath math="x" /> に依存する方程式は、一般には初等関数で解けません。そこで、解をべき級数の形で求め、係数を順に決めていく方法を考えます。この節では、係数が解析的な点のまわりでこの方法がうまくいくことを示します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">手順の発想は単純です。解を係数が未知の級数とおき、方程式に代入して、同じ次数の項どうしを比べます。ただし、そうして得た級数が収束しなければ解とは呼べないので、収束の保証が理論の中心になります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">べき級数解の定義と収束</h2>

            <p className="leading-relaxed">
                2 階の線形同次方程式を、最高階の係数で割った標準形 <InlineMath math="y'' + p(x)y' + q(x)y = 0" /> で考えます。べき級数で解くには、係数 <InlineMath math="p, q" /> 自身がべき級数で表せることが必要です。
            </p>

            <ContentBox type="definition" title="Definition 1.1-1 (通常点)">
                <p>方程式</p>
                <BlockMath math="y'' + p(x)y' + q(x)y = 0" />
                <p>の係数 <InlineMath math="p, q" /> がともに点 <InlineMath math="x_0" /> で解析的であるとき、すなわち <InlineMath math="x_0" /> を中心とする収束べき級数に展開できるとき、<InlineMath math="x_0" /> をこの方程式の<b>通常点</b>（ordinary point）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-1 (通常点の判定)">
                <p>エルミート方程式 <InlineMath math="y'' - 2xy' + 2ny = 0" /> では <InlineMath math="p = -2x" />、<InlineMath math="q = 2n" /> は多項式なので、すべての点が通常点である。</p>
                <p>ルジャンドル方程式 <InlineMath math="(1 - x^2)y'' - 2xy' + n(n+1)y = 0" /> を <InlineMath math="y''" /> について解くと</p>
                <BlockMath math="p(x) = \frac{-2x}{1 - x^2}, \qquad q(x) = \frac{n(n+1)}{1 - x^2}" />
                <p>である。これらは <InlineMath math="x = \pm 1" /> で定義されず、そこでは解析的でない。<InlineMath math="x = 0" /> では等比級数 <InlineMath math="\displaystyle \frac{1}{1 - x^2} = \sum_k x^{2k}" /> により展開でき、通常点である。この展開の収束半径は 1 である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                通常点のまわりで求めたい解の形を、定義として固定します。
            </p>

            <ContentBox type="definition" title="Definition 1.1-2 (べき級数解)">
                <p>ある <InlineMath math="R > 0" /> について <InlineMath math="|x - x_0| < R" /> で収束するべき級数</p>
                <BlockMath math="y(x) = \sum_{n=0}^{\infty}a_n(x - x_0)^n" />
                <p>が、その区間で方程式を満たすとき、これを <InlineMath math="x_0" /> のまわりの<b>べき級数解</b>という。<InlineMath math="x_0" /> を展開の中心という。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 1.1-2 (<InlineMath math="y'' + y = 0" /> のべき級数解)</span>}>
                <p><InlineMath math="y = \sum a_nx^n" /> とおくと、項別微分により <InlineMath math="\displaystyle y'' = \sum_{n\ge 0}(n+2)(n+1)a_{n+2}x^n" /> である。<InlineMath math="y'' + y = 0" /> の <InlineMath math="x^n" /> の係数を比較すると</p>
                <BlockMath math="a_{n+2} = -\frac{a_n}{(n+2)(n+1)}" />
                <p>を得る。<InlineMath math="a_0 = 1" />、<InlineMath math="a_1 = 0" /> とすると <InlineMath math="a_{2k} = (-1)^k/(2k)!" />、奇数番目は 0 となり、<InlineMath math="y = \cos x" /> の級数である。<InlineMath math="a_0 = 0" />、<InlineMath math="a_1 = 1" /> とすると <InlineMath math="a_{2k+1} = (-1)^k/(2k+1)!" /> となり、<InlineMath math="y = \sin x" /> の級数である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この例では漸化式から係数が順に決まり、級数はすべての <InlineMath math="x" /> で収束しました。一般の通常点でも同じことが成り立ち、収束半径は係数の展開の収束半径以上になります。
            </p>

            <ContentBox type="theorem" title="Theorem 1.1-1 (通常点でのべき級数解の存在)">
                <p><InlineMath math="p, q" /> の <InlineMath math="x_0" /> を中心とする展開が <InlineMath math="|x - x_0| < R" /> で収束するとする。このとき任意の <InlineMath math="a_0, a_1" /> に対して、<InlineMath math="y(x_0) = a_0" />、<InlineMath math="y'(x_0) = a_1" /> を満たすべき級数解がただ一つ存在し、<InlineMath math="|x - x_0| < R" /> で収束する。特に、線形独立な 2 つのべき級数解が存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="x_0 = 0" /> としてよい。<InlineMath math="p = \sum p_kx^k" />、<InlineMath math="q = \sum q_kx^k" /> とし、<InlineMath math="y = \sum a_nx^n" /> を代入して <InlineMath math="x^n" /> の係数を比較すると</p>
                <BlockMath math="\begin{aligned} &(n+2)(n+1)a_{n+2} \\ &= -\sum_{k=0}^{n}\big((k+1)a_{k+1}p_{n-k} + a_kq_{n-k}\big) \end{aligned}" />
                <p>を得る。右辺は <InlineMath math="a_0, \ldots, a_{n+1}" /> だけで決まるので、<InlineMath math="a_0, a_1" /> を与えると係数はすべて一意に決まる。これで一意性が示された。</p>
                <p>収束を示す。<InlineMath math="0 < r < R" /> を任意にとる。<InlineMath math="\sum p_kr^k" /> と <InlineMath math="\sum q_kr^k" /> は収束するので項は有界であり、ある <InlineMath math="M > 0" /> で <InlineMath math="|p_k|, |q_k| \le Mr^{-k}" /> となる。<InlineMath math="A_0 = A_1 = |a_0| + |a_1| + 1" /> とし、<InlineMath math="n \ge 0" /> について</p>
                <BlockMath math="\begin{aligned} &(n+2)(n+1)A_{n+2} \\ &= M\sum_{k=0}^{n}\big((k+1)A_{k+1} + A_k\big)r^{k-n} \end{aligned}" />
                <p>で正の数列 <InlineMath math="A_n" /> を定める。帰納法により <InlineMath math="|a_n| \le A_n" /> である。右辺の和を <InlineMath math="S_n" /> とおくと <InlineMath math="S_n = S_{n-1}/r + (n+1)A_{n+1} + A_n" /> なので、<InlineMath math="n \ge 1" /> で</p>
                <BlockMath math="\begin{aligned} &(n+2)(n+1)A_{n+2} \\ &= \frac{n(n+1)}{r}A_{n+1} + M\big((n+1)A_{n+1} + A_n\big) \end{aligned}" />
                <p>が成り立つ。同じ式を 1 つ前の添字で書くと <InlineMath math="(n+1)nA_{n+1} \ge MnA_n" />、すなわち <InlineMath math="A_n/A_{n+1} \le (n+1)/M" /> である。両辺を <InlineMath math="(n+2)(n+1)A_{n+1}" /> で割ると</p>
                <BlockMath math="\frac{A_{n+2}}{A_{n+1}} = \frac{n/r + M}{n+2} + \frac{MA_n}{(n+2)(n+1)A_{n+1}}" />
                <p>であり、最後の項は <InlineMath math="1/(n+2)" /> 以下である。よって <InlineMath math="A_{n+2}/A_{n+1} \to 1/r" /> となり、ダランベールの判定法から <InlineMath math="\sum A_n|x|^n" /> は <InlineMath math="|x| < r" /> で収束する。比較判定法で <InlineMath math="\sum a_nx^n" /> も <InlineMath math="|x| < r" /> で収束する。収束円の内部では項別微分でき、べき級数の積の係数は上の漸化式の右辺になるので、和は方程式を満たす。<InlineMath math="r < R" /> は任意なので、<InlineMath math="|x| < R" /> で収束する解を得る。</p>
                <p>最後に、<InlineMath math="(a_0, a_1) = (1, 0)" /> と <InlineMath math="(0, 1)" /> に対応する解 <InlineMath math="y_1, y_2" /> のロンスキアンは <InlineMath math="x = 0" /> で <InlineMath math="1" /> なので、2 つは線形独立である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                定理が保証する収束半径は、実軸上だけを見ていると予想しにくい値になることがあります。
            </p>

            <ContentBox type="remark" title="収束半径と複素特異点">
                <p>方程式 <InlineMath math="(1 + x^2)y'' + 2xy' = 0" /> の係数 <InlineMath math="p = 2x/(1 + x^2)" /> は実軸全体で滑らかですが、<InlineMath math="x = 0" /> のまわりの展開の収束半径は 1 です。これは <InlineMath math="1 + x^2" /> が複素平面の <InlineMath math="\pm i" /> で 0 になるためです。実際、解 <InlineMath math="\arctan x = x - x^3/3 + x^5/5 - \cdots" /> の級数も <InlineMath math="|x| < 1" /> でしか収束しません。べき級数解の収束半径は、複素平面で最も近い特異点までの距離で決まります（複素解析）。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">収束の保証が得られたので、実際の計算に移ります。漸化式が何項おきの関係になるかによって、偶数次と奇数次の係数が別々に決まることがあります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">係数の逐次決定と具体例</h2>

            <p className="leading-relaxed">
                実際の計算では、級数を代入して <InlineMath math="x^n" /> の係数を比べ、漸化式を作ります。量子力学の調和振動子に現れるエルミート方程式で、手順を確認します。
            </p>

            <ContentBox type="example" title="Example 1.1-3 (エルミート方程式)">
                <p><InlineMath math="y'' - 2xy' + 2ny = 0" /> に <InlineMath math="y = \sum a_kx^k" /> を代入する。<InlineMath math="xy' = \sum ka_kx^k" /> なので、<InlineMath math="x^k" /> の係数から</p>
                <BlockMath math="(k+2)(k+1)a_{k+2} - 2ka_k + 2na_k = 0" />
                <p>すなわち</p>
                <BlockMath math="a_{k+2} = \frac{2(k - n)}{(k+2)(k+1)}a_k" />
                <p>を得る。<InlineMath math="n = 2" />、<InlineMath math="a_0 = 1" />、<InlineMath math="a_1 = 0" /> とすると <InlineMath math="a_2 = 2(0 - 2)/2 = -2" />、<InlineMath math="a_4 = 2(2 - 2)a_2/12 = 0" /> で、以後の偶数番目の係数もすべて 0 になる。よって多項式解 <InlineMath math="y = 1 - 2x^2" /> を得る。実際、<InlineMath math="y'' = -4" />、<InlineMath math="-2xy' = 8x^2" />、<InlineMath math="4y = 4 - 8x^2" /> の和は 0 である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-4 (エアリー方程式)">
                <p><InlineMath math="y'' - xy = 0" /> に <InlineMath math="y = \sum a_nx^n" /> を代入すると、<InlineMath math="x^0" /> の係数から <InlineMath math="2a_2 = 0" />、<InlineMath math="x^{n+1}" /> の係数から</p>
                <BlockMath math="a_{n+3} = \frac{a_n}{(n+3)(n+2)}" />
                <p>を得る。<InlineMath math="a_0 = 1" />、<InlineMath math="a_1 = 0" /> とすると <InlineMath math="a_3 = 1/6" />、<InlineMath math="a_6 = (1/6)/30 = 1/180" /> となり</p>
                <BlockMath math="y_1 = 1 + \frac{x^3}{6} + \frac{x^6}{180} + \cdots" />
                <p>である。<InlineMath math="a_0 = 0" />、<InlineMath math="a_1 = 1" /> とすると <InlineMath math="a_4 = 1/12" />、<InlineMath math="a_7 = (1/12)/42 = 1/504" /> となり</p>
                <BlockMath math="y_2 = x + \frac{x^4}{12} + \frac{x^7}{504} + \cdots" />
                <p>である。係数は多項式なので、どちらもすべての <InlineMath math="x" /> で収束する（Theorem 1.1-1）。ロンスキアンは <InlineMath math="x = 0" /> で <InlineMath math="y_1y_2' - y_1'y_2 = 1" /> であり、<InlineMath math="p = 0" /> なので恒等的に 1 である。よって 2 つは線形独立である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                エルミート方程式の例のように、漸化式の分子が 0 になると級数が有限項で終わります。この現象には物理的に重要な意味があります。
            </p>

            <ContentBox type="remark" title="多項式解の重要性">
                <p>エルミート方程式の漸化式は <InlineMath math="k = n" /> で分子が 0 になるので、<InlineMath math="n" /> が 0 以上の整数のとき、偶奇の一方の級数が <InlineMath math="n" /> 次の多項式で終わります。これがエルミート多項式です。同様にルジャンドル方程式からはルジャンドル多項式が生まれます（§1.5）。量子力学では、無限級数のままでは解が遠方で急増して物理的に許されないため、級数が途切れる条件がエネルギーの量子化を与えます。</p>
            </ContentBox>


            <p className="leading-relaxed">
                以上で「通常点まわりのべき級数解」の説明を終えます。最後に、この節の要点を振り返っておきます。次の §1.2 では「確定特異点と指標方程式」を扱います。
            </p>

            <ContentBox type="note" title="§1.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>係数 <InlineMath math="p, q" /> が解析的な点を通常点といい、そのまわりでべき級数解を求められる。</li>
                    <li>級数を代入して係数を比べると漸化式が得られ、<InlineMath math="a_0, a_1" /> を与えれば係数がすべて決まる。</li>
                    <li>べき級数解の収束半径は、係数の展開の収束半径以上である（優級数による証明）。</li>
                    <li>漸化式が途中で途切れると多項式解が得られ、エルミート多項式やルジャンドル多項式になる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
