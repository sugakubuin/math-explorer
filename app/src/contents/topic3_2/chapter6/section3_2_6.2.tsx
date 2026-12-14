import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function SingularityClassification() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                関数が正則でない点のうち、その点のまわりでは正則であるものを孤立特異点といいます。孤立特異点のまわりではローラン展開ができるので、主要部の形によって特異点を分類できます。本節では、特異点を除去可能特異点・極・真性特異点の3種類に分け、それぞれを関数の振る舞いで特徴づけます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">同じ「正則でない点」でも、近づいたときの関数の様子はさまざまです。値が有限にとどまる場合、無限に大きくなる場合、どちらでもなく激しく変動する場合があります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">孤立特異点とその分類</h2>

            <p>
                まず、孤立特異点を定義します。
            </p>

            <ContentBox type="definition" title="Definition 6.2-1 (孤立特異点)">
                <p>関数 <InlineMath math="f" /> がある <InlineMath math="r > 0" /> について穴あき円板 <InlineMath math="A(c; 0, r) = \{0 < |z - c| < r\}" /> 上で正則であるとき、点 <InlineMath math="c" /> を <InlineMath math="f" /> の<b>孤立特異点（isolated singularity）</b>という（<InlineMath math="f" /> は <InlineMath math="c" /> で定義されていなくても、定義されていてもよい）。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 6.2-1 (孤立特異点の例)">
                <p><InlineMath math="\sin z/z" /> は <InlineMath math="0 < |z| < \infty" /> で正則なので、<InlineMath math="0" /> は孤立特異点である。<InlineMath math="1/(z^2 + 1)" /> の孤立特異点は <InlineMath math="\pm i" /> であり、<InlineMath math="e^{1/z}" /> の孤立特異点は <InlineMath math="0" /> である。一方 <InlineMath math="f(z) = 1/\sin(1/z)" /> は、<InlineMath math="\sin(1/z) = 0" /> となる点 <InlineMath math="z = 1/(k\pi)" />（<InlineMath math="k \in \mathbb{Z} \setminus \{0\}" />）で定義されない。これらの点は <InlineMath math="0" /> に集積するので、<InlineMath math="0" /> のどんな穴あき円板にも <InlineMath math="f" /> が正則でない点が含まれ、<InlineMath math="0" /> は孤立特異点ではない。</p>

            </ContentBox>

            <p>
                孤立特異点 <InlineMath math="c" /> のまわりでは、Theorem 6.1-1 により <InlineMath math="f" /> は <InlineMath math="A(c; 0, r)" /> 上でローラン展開されます。その主要部によって、特異点を分類します。
            </p>

            <ContentBox type="definition" title="Definition 6.2-2 (孤立特異点の分類)">
                <p><InlineMath math="c" /> を <InlineMath math="f" /> の孤立特異点とし、<InlineMath math="A(c; 0, r)" /> でのローラン展開を <InlineMath math="\displaystyle f(z) = \sum_{n=-\infty}^{\infty} c_n (z - c)^n" /> とする。</p>
                <p className="mt-2">(1) 主要部が <InlineMath math="0" />、すなわちすべての <InlineMath math="n \ge 1" /> で <InlineMath math="c_{-n} = 0" /> のとき、<InlineMath math="c" /> を<b>除去可能特異点（removable singularity）</b>という。</p>
                <p className="mt-2">(2) 正の整数 <InlineMath math="m" /> について <InlineMath math="c_{-m} \neq 0" /> かつ <InlineMath math="n > m" /> で <InlineMath math="c_{-n} = 0" /> のとき、<InlineMath math="c" /> を<b><InlineMath math="m" /> 位の極（pole of order <InlineMath math="m" />）</b>という。<InlineMath math="1" /> 位の極を<b>単純極（simple pole）</b>ともいう。</p>
                <p className="mt-2">(3) <InlineMath math="c_{-n} \neq 0" /> となる <InlineMath math="n \ge 1" /> が無限に多くあるとき、<InlineMath math="c" /> を<b>真性特異点（essential singularity）</b>という。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 6.2-2 (分類の例)">
                <p><InlineMath math="\sin z/z = 1 - z^2/3! + z^4/5! - \cdots" /> は主要部が <InlineMath math="0" /> なので、<InlineMath math="0" /> は除去可能特異点である。<InlineMath math="f(z) = 1/(z^2(z - 1))" /> は、<InlineMath math="0 < |z| < 1" /> で <InlineMath math="1/(z - 1) = -\sum z^n" /> より <InlineMath math="f(z) = -1/z^2 - 1/z - 1 - z - \cdots" /> なので、<InlineMath math="0" /> は2位の極である。<InlineMath math="1" /> の近くでは <InlineMath math="1/z^2" /> が正則なので、テイラー展開 <InlineMath math="1/z^2 = 1 - 2(z - 1) + \cdots" /> を <InlineMath math="z - 1" /> で割ると <InlineMath math="f(z) = 1/(z - 1) - 2 + \cdots" /> となり、<InlineMath math="1" /> は単純極である。<InlineMath math="e^{1/z}" /> は Example 6.1-2 より主要部が無限項なので、<InlineMath math="0" /> は真性特異点である。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">主要部がない、有限個の項からなる、無限に続く、という3つの場合に分けました。この区別を、関数の値の振る舞いから見分けることを考えます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">特異点の判定</h2>

            <p>
                ローラン展開を求めなくても、関数の大きさだけで特異点の種類を判定できます。まず、有界なら除去可能であることを示します。
            </p>

            <ContentBox type="theorem" title="Theorem 6.2-1 (リーマンの除去可能特異点定理)">
                <p><InlineMath math="c" /> を <InlineMath math="f" /> の孤立特異点とし、<InlineMath math="f" /> が <InlineMath math="c" /> のある穴あき円板の上で有界であるとする。このとき <InlineMath math="c" /> は除去可能特異点であり、<InlineMath math="f(c)" /> をローラン展開の定数項 <InlineMath math="c_0" /> と定めれば（<InlineMath math="f" /> が <InlineMath math="c" /> で定義されていればその値を取り替えれば）、<InlineMath math="f" /> は <InlineMath math="c" /> でも正則になる。これを<b>リーマンの除去可能特異点定理（Riemann's removable singularity theorem）</b>という。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="0 < |z - c| < r" /> で <InlineMath math="|f| \le M" /> とする。<InlineMath math="n \ge 1" /> と <InlineMath math="0 < \rho < r" /> について、Theorem 6.1-1 の係数の公式と ML 不等式より</p>
                <BlockMath math="\begin{aligned} |c_{-n}| &= \left|\frac{1}{2\pi i}\oint_{|\zeta - c| = \rho} f(\zeta)(\zeta - c)^{n-1}\,d\zeta\right| \\ &\le \frac{1}{2\pi}M\rho^{n-1} \cdot 2\pi\rho = M\rho^n \end{aligned}" />
                <p className="mt-2">である。<InlineMath math="\rho \to 0" /> とすると <InlineMath math="c_{-n} = 0" /> となる。よって <InlineMath math="0 < |z - c| < r" /> で <InlineMath math="\displaystyle f(z) = \sum_{n \ge 0} c_n (z - c)^n" /> であり、<InlineMath math="f(c) = c_0" /> と定めると <InlineMath math="f" /> は <InlineMath math="D(c, r)" /> 上で冪級数に等しく、Theorem 2.3-1 より正則である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                除去可能特異点は、関数の値を定め直せば消える見かけ上の特異点です。次に、極を特徴づけます。
            </p>

            <ContentBox type="theorem" title="Theorem 6.2-2 (極の特徴づけ)">
                <p><InlineMath math="c" /> を <InlineMath math="f" /> の孤立特異点とし、<InlineMath math="m" /> を正の整数とする。次の3条件は同値である。</p>
                <p className="mt-2">(1) <InlineMath math="c" /> は <InlineMath math="f" /> の <InlineMath math="m" /> 位の極である。</p>
                <p className="mt-2">(2) ある <InlineMath math="r > 0" /> と <InlineMath math="D(c, r)" /> 上の正則関数 <InlineMath math="g" /> で <InlineMath math="g(c) \neq 0" /> となるものがあって、<InlineMath math="0 < |z - c| < r" /> で <InlineMath math="f(z) = g(z)/(z - c)^m" /> となる。</p>
                <p className="mt-2">(3) ある <InlineMath math="r > 0" /> について <InlineMath math="0 < |z - c| < r" /> で <InlineMath math="f(z) \neq 0" /> であり、<InlineMath math="1/f" /> は <InlineMath math="c" /> で値 <InlineMath math="0" /> と定めると <InlineMath math="D(c, r)" /> 上で正則で、<InlineMath math="c" /> はその <InlineMath math="m" /> 位の零点である。</p>
                <p className="mt-2">さらに、<InlineMath math="c" /> が <InlineMath math="f" /> の（ある位数の）極であるための必要十分条件は、<InlineMath math="z \to c" /> のとき <InlineMath math="|f(z)| \to \infty" /> となることである。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\Rightarrow" /> (2)：ローラン展開が <InlineMath math="\displaystyle f(z) = \sum_{n \ge -m} c_n (z - c)^n" />、<InlineMath math="c_{-m} \neq 0" /> なので、<InlineMath math="\displaystyle g(z) = (z - c)^m f(z) = \sum_{n \ge -m} c_n (z - c)^{n+m}" /> は冪級数であり、<InlineMath math="g(c) = c_{-m} \neq 0" /> と定めれば正則である。</p>
                <p className="mt-2">(2) <InlineMath math="\Rightarrow" /> (1)：<InlineMath math="g" /> のテイラー展開を <InlineMath math="\displaystyle g(z) = \sum_{k \ge 0} b_k (z - c)^k" /> とすると <InlineMath math="\displaystyle f(z) = \sum_{k \ge 0} b_k (z - c)^{k-m}" /> であり、ローラン展開の一意性よりこれが <InlineMath math="f" /> のローラン展開である。<InlineMath math="b_0 = g(c) \neq 0" /> なので <InlineMath math="c" /> は <InlineMath math="m" /> 位の極である。</p>
                <p className="mt-2">(2) <InlineMath math="\Rightarrow" /> (3)：<InlineMath math="g" /> は連続で <InlineMath math="g(c) \neq 0" /> なので、<InlineMath math="r" /> を小さくとり直せば <InlineMath math="D(c, r)" /> 上で <InlineMath math="g \neq 0" /> である。このとき <InlineMath math="1/f = (z - c)^m/g(z)" /> は <InlineMath math="D(c, r)" /> 上で正則で（<InlineMath math="c" /> で値 <InlineMath math="0" />）、<InlineMath math="1/g" /> のテイラー展開の定数項は <InlineMath math="1/g(c) \neq 0" /> なので、<InlineMath math="1/f" /> のテイラー展開は <InlineMath math="(z - c)^m" /> の項から始まり、<InlineMath math="c" /> は <InlineMath math="m" /> 位の零点である。</p>
                <p className="mt-2">(3) <InlineMath math="\Rightarrow" /> (2)：Proposition 5.4-1 (1) より <InlineMath math="1/f(z) = (z - c)^m k(z)" />、<InlineMath math="k" /> は正則で <InlineMath math="k(c) \neq 0" /> と書ける。<InlineMath math="0 < |z - c| < r" /> では <InlineMath math="1/f \neq 0" /> なので <InlineMath math="k \neq 0" /> であり、<InlineMath math="D(c, r)" /> 上で <InlineMath math="k \neq 0" /> である。<InlineMath math="g = 1/k" /> とおけばよい。</p>
                <p className="mt-2">最後の主張について、<InlineMath math="c" /> が <InlineMath math="m" /> 位の極なら (2) より <InlineMath math="|f(z)| = |g(z)|/|z - c|^m \to \infty" /> である。逆に <InlineMath math="|f(z)| \to \infty" /> なら、<InlineMath math="c" /> のある穴あき円板で <InlineMath math="|f| > 1" /> なので、<InlineMath math="1/f" /> はそこで正則かつ有界であり、Theorem 6.2-1 より <InlineMath math="c" /> での値を <InlineMath math="\lim 1/f = 0" /> と定めて正則に延長される。<InlineMath math="1/f" /> は穴あき円板で <InlineMath math="0" /> にならないので恒等的に <InlineMath math="0" /> ではなく、Proposition 5.4-1 (2) より <InlineMath math="c" /> はある位数 <InlineMath math="m" /> の零点である。(3) <InlineMath math="\Rightarrow" /> (1) より <InlineMath math="c" /> は <InlineMath math="m" /> 位の極である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                除去可能特異点では <InlineMath math="f" /> は有界、極では <InlineMath math="|f| \to \infty" /> でした。残る真性特異点では、関数の振る舞いは非常に激しくなります。
            </p>

            <ContentBox type="theorem" title="Theorem 6.2-3 (カゾラティ＝ワイエルシュトラスの定理)">
                <p><InlineMath math="c" /> を <InlineMath math="f" /> の真性特異点とする。任意の <InlineMath math="\delta > 0" /> について、<InlineMath math="f" /> の穴あき円板 <InlineMath math="0 < |z - c| < \delta" /> における値の集合は <InlineMath math="\mathbb{C}" /> で稠密である。すなわち、任意の <InlineMath math="w \in \mathbb{C}" /> と <InlineMath math="\varepsilon > 0" /> に対し、<InlineMath math="0 < |z - c| < \delta" /> かつ <InlineMath math="|f(z) - w| < \varepsilon" /> となる <InlineMath math="z" /> が存在する。これを<b>カゾラティ＝ワイエルシュトラスの定理（Casorati-Weierstrass theorem）</b>という。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>結論が成り立たないと仮定すると、ある <InlineMath math="w" />、<InlineMath math="\varepsilon > 0" />、<InlineMath math="\delta > 0" /> について、<InlineMath math="0 < |z - c| < \delta" /> で <InlineMath math="|f(z) - w| \ge \varepsilon" /> となる（<InlineMath math="\delta" /> は <InlineMath math="f" /> が正則な穴あき円板の半径以下にとる）。<InlineMath math="h(z) = 1/(f(z) - w)" /> はこの穴あき円板で正則で <InlineMath math="|h| \le 1/\varepsilon" /> なので、Theorem 6.2-1 より <InlineMath math="c" /> で正則に延長される。<InlineMath math="h(c) \neq 0" /> なら <InlineMath math="f = w + 1/h" /> は <InlineMath math="c" /> の近くで正則な関数に等しく、<InlineMath math="c" /> は除去可能特異点になる。<InlineMath math="h(c) = 0" /> なら、<InlineMath math="h" /> は穴あき円板で <InlineMath math="0" /> にならないので恒等的に <InlineMath math="0" /> ではなく、<InlineMath math="c" /> はある位数 <InlineMath math="m" /> の零点である。Theorem 6.2-2 の (3) <InlineMath math="\Rightarrow" /> (1) を <InlineMath math="f - w" /> に適用すると、<InlineMath math="c" /> は <InlineMath math="f - w" /> の <InlineMath math="m" /> 位の極であり、<InlineMath math="f" /> と <InlineMath math="f - w" /> の主要部は等しいので、<InlineMath math="c" /> は <InlineMath math="f" /> の極になる。どちらの場合も <InlineMath math="c" /> が真性特異点であることに反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                <InlineMath math="e^{1/z}" /> の場合には、稠密どころか、ほとんどすべての値を実際にとります。
            </p>

            <ContentBox type="example" title={<span>Example 6.2-3 (<InlineMath math="e^{1/z}" /> の値)</span>}>
                <p><InlineMath math="w \neq 0" /> を任意にとる。<InlineMath math="z_k = 1/(\mathrm{Log}\, w + 2k\pi i)" /> とおくと、<InlineMath math="|k|" /> が大きければ分母は <InlineMath math="0" /> でなく、<InlineMath math="e^{1/z_k} = e^{\mathrm{Log}\, w}e^{2k\pi i} = w" /> である。<InlineMath math="k \to \infty" /> のとき <InlineMath math="|z_k| \to 0" /> なので、<InlineMath math="0" /> のどんな近傍でも <InlineMath math="e^{1/z}" /> は値 <InlineMath math="w" /> を（無限回）とる。値 <InlineMath math="0" /> だけは、指数関数が <InlineMath math="0" /> にならないのでとらない。これはカゾラティ＝ワイエルシュトラスの定理と整合する。</p>

            </ContentBox>

            <p>
                極だけを特異点にもつ関数は、正則関数と同様によく現れるので、名前をつけておきます。
            </p>

            <ContentBox type="definition" title="Definition 6.2-3 (有理型関数)">
                <p><InlineMath math="U" /> を開集合とし、<InlineMath math="P \subset U" /> を <InlineMath math="U" /> の中に集積点をもたない集合とする。<InlineMath math="f" /> が <InlineMath math="U \setminus P" /> 上で正則で、<InlineMath math="P" /> の各点が <InlineMath math="f" /> の極であるとき、<InlineMath math="f" /> を <InlineMath math="U" /> 上の<b>有理型関数（meromorphic function）</b>という。</p>

            </ContentBox>

            <ContentBox type="example" title={<span>Example 6.2-4 (<InlineMath math="\tan z" /> の極)</span>}>
                <p><InlineMath math="\tan z = \sin z/\cos z" /> は、<InlineMath math="\cos z = 0" /> となる点 <InlineMath math="z_k = \pi/2 + k\pi" />（Proposition 3.2-1 (5)）を除いて正則である。<InlineMath math="z_k" /> は集積点をもたない。<InlineMath math="\cos z" /> の導関数 <InlineMath math="-\sin z" /> は <InlineMath math="z_k" /> で <InlineMath math="\mp 1 \neq 0" /> なので <InlineMath math="z_k" /> は <InlineMath math="\cos z" /> の単純零点であり、Proposition 5.4-1 より <InlineMath math="\cos z = (z - z_k)k(z)" />、<InlineMath math="k(z_k) = -\sin z_k" /> と書ける。よって <InlineMath math="\tan z = g(z)/(z - z_k)" />、<InlineMath math="g = \sin z/k(z)" />、<InlineMath math="g(z_k) = -1 \neq 0" /> であり、Theorem 6.2-2 より <InlineMath math="z_k" /> は単純極である。したがって <InlineMath math="\tan z" /> は <InlineMath math="\mathbb{C}" /> 上の有理型関数である。有理関数も、分母の零点を極とする <InlineMath math="\mathbb{C}" /> 上の有理型関数である。</p>

            </ContentBox>

            <p>
                カゾラティ＝ワイエルシュトラスの定理は、さらに強い形に精密化されます。
            </p>

            <ContentBox type="remark" title="ピカールの大定理">
                <p>Example 6.2-3 で見たように、<InlineMath math="e^{1/z}" /> は <InlineMath math="0" /> の近傍で <InlineMath math="0" /> 以外のすべての値をとりました。実はこれは一般的な現象であり、真性特異点の任意の近傍で、<InlineMath math="f" /> は高々1つの例外を除くすべての複素数値を無限回とることが知られています（ピカールの大定理）。その証明には、本トピックの範囲を超える道具が必要であり、より進んだ複素解析で扱います。</p>

            </ContentBox>

            <p>
                本節の要点をまとめます。
            </p>

            <ContentBox type="note" title="§6.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>孤立特異点は、ローラン展開の主要部が <InlineMath math="0" /> か、有限項か、無限項かにより、除去可能特異点・極・真性特異点に分類される。</li>
                    <li>リーマンの定理：孤立特異点の近くで有界なら、除去可能特異点である。</li>
                    <li><InlineMath math="m" /> 位の極は <InlineMath math="f = g/(z - c)^m" />（<InlineMath math="g(c) \neq 0" />）と書けることと同値であり、極であることは <InlineMath math="|f| \to \infty" /> と同値である。</li>
                    <li>真性特異点の近くでは、<InlineMath math="f" /> の値は <InlineMath math="\mathbb{C}" /> で稠密である（カゾラティ＝ワイエルシュトラスの定理）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
