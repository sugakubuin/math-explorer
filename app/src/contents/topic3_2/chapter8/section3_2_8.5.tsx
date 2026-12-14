import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function RiemannMappingTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                §8.2 と §8.3 で、上半平面・帯・扇形・半円板などが、いずれも単位円板と等角同値であることを見ました。本節では、これが偶然ではないことを主張するリーマンの写像定理を紹介します。その準備として、まず単位円板からそれ自身への等角写像をすべて決定します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">2つの領域が等角同値かどうかを調べるには、片方の領域の自己等角写像がどれだけあるかを知ることが役立ちます。同値な写像どうしは、自己等角写像の分だけの違いをもつからです。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">単位円板の自己等角写像</h2>

            <p>
                シュワルツの補題を用いると、単位円板の自己等角写像を完全に決定できます。
            </p>

            <ContentBox type="theorem" title="Theorem 8.5-1 (単位円板の自己等角写像)">
                <p><InlineMath math="\mathbb{D}" /> から <InlineMath math="\mathbb{D}" /> への等角写像は</p>
                <BlockMath math="f(z) = e^{i\theta}\frac{z - a}{1 - \overline{a}z} \qquad (|a| < 1,\ \theta \in \mathbb{R})" />
                <p className="mt-2">の形のものに限る。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Proposition 8.2-3 より、この形の写像は等角写像である。逆に <InlineMath math="f" /> を <InlineMath math="\mathbb{D}" /> から <InlineMath math="\mathbb{D}" /> への等角写像とし、<InlineMath math="a = f^{-1}(0)" />、<InlineMath math="\varphi_a(z) = (z - a)/(1 - \overline{a}z)" /> とおく。<InlineMath math="g = f \circ \varphi_a^{-1}" /> は <InlineMath math="\mathbb{D}" /> から <InlineMath math="\mathbb{D}" /> への等角写像で <InlineMath math="g(0) = f(a) = 0" /> を満たす。Theorem 8.1-2 より <InlineMath math="g^{-1}" /> も <InlineMath math="\mathbb{D}" /> から <InlineMath math="\mathbb{D}" /> への正則関数で <InlineMath math="g^{-1}(0) = 0" /> である。シュワルツの補題（Theorem 5.3-2）を <InlineMath math="g" /> と <InlineMath math="g^{-1}" /> に適用すると、<InlineMath math="z \in \mathbb{D}" /> について</p>
                <BlockMath math="|z| = |g^{-1}(g(z))| \le |g(z)| \le |z|" />
                <p className="mt-2">となるので <InlineMath math="|g(z)| = |z|" /> である。シュワルツの補題の等号の場合より <InlineMath math="g(z) = e^{i\theta}z" /> であり、<InlineMath math="f = g \circ \varphi_a" /> は主張の形である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この定理から、正規化の条件を課すと自己等角写像が1つに決まることがわかります。
            </p>

            <ContentBox type="example" title="Example 8.5-1 (正規化された自己等角写像)">
                <p><InlineMath math="\mathbb{D}" /> の自己等角写像 <InlineMath math="f" /> で <InlineMath math="f(1/2) = 0" /> かつ <InlineMath math="f'(1/2) > 0" /> を満たすものを求める。Theorem 8.5-1 より <InlineMath math="f(z) = e^{i\theta}(z - a)/(1 - \overline{a}z)" /> であり、<InlineMath math="f(1/2) = 0" /> より <InlineMath math="a = 1/2" /> である。<InlineMath math="f'(z) = e^{i\theta}(1 - |a|^2)/(1 - \overline{a}z)^2" /> なので <InlineMath math="f'(1/2) = e^{i\theta}(3/4)/(3/4)^2 = (4/3)e^{i\theta}" /> であり、これが正の実数になるのは <InlineMath math="e^{i\theta} = 1" /> のときに限る。よって</p>
                <BlockMath math="f(z) = \frac{z - 1/2}{1 - z/2} = \frac{2z - 1}{2 - z}" />
                <p className="mt-2">がただ1つの解である。</p>

            </ContentBox>

            <p>
                単位円板の自己等角写像は、幾何学的にも重要な意味をもちます。
            </p>

            <ContentBox type="remark" title="双曲幾何との関係">
                <p>単位円板 <InlineMath math="\mathbb{D}" /> に、点 <InlineMath math="z" /> での微小な長さを <InlineMath math="2|dz|/(1 - |z|^2)" /> で測る距離を入れたものを、ポアンカレ円板模型といいます。これは平行線の公理が成り立たない双曲幾何のモデルであり、Theorem 8.5-1 の写像はちょうどこの距離を保つ変換（合同変換）になります。実際 Proposition 8.2-3 の証明の恒等式から <InlineMath math="|\varphi'(z)|/(1 - |\varphi(z)|^2) = 1/(1 - |z|^2)" /> が導かれます。等角写像の理論と非ユークリッド幾何が、ここで結びついています。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">単位円板の対称性がわかったので、次は一般の領域を考えます。どのような領域が単位円板に写せるのかという問いに、驚くほど簡潔な答えがあります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">リーマンの写像定理</h2>

            <p>
                どんな領域でも単位円板と等角同値になるわけではありません。まず、その障害となる例を見ます。
            </p>

            <ContentBox type="example" title={<span>Example 8.5-2 (<InlineMath math="\mathbb{C}" /> と <InlineMath math="\mathbb{D}" /> は等角同値でない)</span>}>
                <p>等角写像 <InlineMath math="f : \mathbb{C} \to \mathbb{D}" /> があったとすると、<InlineMath math="f" /> は整関数で <InlineMath math="|f| < 1" /> を満たすので、リウヴィルの定理（Theorem 5.2-2）より定数である。これは <InlineMath math="f" /> が全単射であることに反する。したがって <InlineMath math="\mathbb{C}" /> は単連結であるにもかかわらず、<InlineMath math="\mathbb{D}" /> と等角同値でない。</p>

            </ContentBox>

            <p className="leading-relaxed">例が示すように、複素平面全体だけは、有界な領域に写すことができません。その理由はリウヴィルの定理にあります。</p>

            <p>
                この例外を除けば、単連結領域はすべて単位円板と等角同値です。
            </p>

            <ContentBox type="theorem" title="Theorem 8.5-2 (リーマンの写像定理)">
                <p><InlineMath math="U" /> を <InlineMath math="\mathbb{C}" /> と異なる単連結領域とし、<InlineMath math="a \in U" /> とする。このとき、<InlineMath math="f(a) = 0" /> かつ <InlineMath math="f'(a) > 0" /> を満たす等角写像 <InlineMath math="f : U \to \mathbb{D}" /> がただ1つ存在する。これを<b>リーマンの写像定理（Riemann mapping theorem）</b>という。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>一意性を示す。<InlineMath math="f_1" />、<InlineMath math="f_2" /> がともに条件を満たすとすると、<InlineMath math="h = f_2 \circ f_1^{-1}" /> は Theorem 8.1-2 より <InlineMath math="\mathbb{D}" /> から <InlineMath math="\mathbb{D}" /> への等角写像で <InlineMath math="h(0) = 0" /> である。Theorem 8.5-1 より <InlineMath math="h(z) = e^{i\theta}(z - b)/(1 - \overline{b}z)" /> と書け、<InlineMath math="h(0) = 0" /> より <InlineMath math="b = 0" />、すなわち <InlineMath math="h(z) = e^{i\theta}z" /> である。連鎖律より <InlineMath math="f_2'(a) = h'(0)f_1'(a) = e^{i\theta}f_1'(a)" /> であり、<InlineMath math="f_1'(a)" /> と <InlineMath math="f_2'(a)" /> はともに正なので <InlineMath math="e^{i\theta} = 1" />、すなわち <InlineMath math="f_1 = f_2" /> である。</p>
                <p className="mt-2">存在については証明の概略を述べる。詳細には正規族に関するモンテルの定理と、単射な正則関数の極限についてのフルヴィッツの定理（発展的な複素解析）が必要である。</p>
                <p className="mt-2">(i) 単連結領域上で <InlineMath math="0" /> にならない正則関数 <InlineMath math="\psi" /> は、正則な平方根をもつ。実際 <InlineMath math="\psi'/\psi" /> は Corollary 4.4-1 より原始関数 <InlineMath math="L" /> をもち、<InlineMath math="(\psi e^{-L})' = 0" /> より <InlineMath math="\psi = Ce^{L}" /> と書けるので、<InlineMath math="\sqrt{C}e^{L/2}" /> が平方根である。</p>
                <p className="mt-2">(ii) <InlineMath math="U" /> から <InlineMath math="\mathbb{D}" /> への単射な正則関数 <InlineMath math="g" /> で <InlineMath math="g(a) = 0" /> となるものの全体 <InlineMath math="\mathcal{F}" /> は空でない。<InlineMath math="b \notin U" /> をとり、(i) により <InlineMath math="q^2 = z - b" /> となる正則関数 <InlineMath math="q" /> をとると、<InlineMath math="q" /> は単射で、<InlineMath math="q(U)" /> と <InlineMath math="-q(U)" /> は交わらない。Theorem 8.1-2 より <InlineMath math="q(U)" /> はある円板 <InlineMath math="D(q(a), \rho)" /> を含むので、<InlineMath math="q(U)" /> は <InlineMath math="D(-q(a), \rho)" /> と交わらず、<InlineMath math="\rho/(q(z) + q(a))" /> は <InlineMath math="U" /> を <InlineMath math="\mathbb{D}" /> に写す単射な正則関数である。これに Proposition 8.2-3 の写像を合成して <InlineMath math="a" /> を <InlineMath math="0" /> に写せばよい。</p>
                <p className="mt-2">(iii) モンテルの定理とフルヴィッツの定理により、<InlineMath math="\mathcal{F}" /> の中で <InlineMath math="|g'(a)|" /> を最大にする <InlineMath math="g" /> が存在する。</p>
                <p className="mt-2">(iv) この <InlineMath math="g" /> は全射である。もし <InlineMath math="w_0 \in \mathbb{D} \setminus g(U)" /> があれば、<InlineMath math="\varphi_{w_0} \circ g" />（<InlineMath math="\varphi_{w_0}(w) = (w - w_0)/(1 - \overline{w_0}w)" />）は <InlineMath math="0" /> にならないので、(i) により正則な平方根 <InlineMath math="s" /> をもつ。<InlineMath math="\tilde{g} = \varphi_{s(a)} \circ s" /> は <InlineMath math="\mathcal{F}" /> に属し、<InlineMath math="g = F \circ \tilde{g}" /> と書ける。ここで <InlineMath math="F = \varphi_{w_0}^{-1} \circ (\text{2乗}) \circ \varphi_{s(a)}^{-1}" /> は <InlineMath math="\mathbb{D}" /> から <InlineMath math="\mathbb{D}" /> への正則関数で <InlineMath math="F(0) = 0" /> であり、2乗を含むので単射でなく、回転ではない。シュワルツの補題より <InlineMath math="|F'(0)| < 1" /> なので、<InlineMath math="|g'(a)| = |F'(0)||\tilde{g}'(a)| < |\tilde{g}'(a)|" /> となり、<InlineMath math="g" /> の最大性に反する。</p>
                <p className="mt-2">最後に、<InlineMath math="g" /> に適当な <InlineMath math="e^{i\theta}" /> を掛けて <InlineMath math="g'(a) > 0" /> とすればよい（<InlineMath math="g'(a) \neq 0" /> は Theorem 8.1-2 による）。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                これまでに構成した写像を使うと、具体的な領域について定理の写像を書き下せます。
            </p>

            <ContentBox type="example" title="Example 8.5-3 (具体的な領域の正規化された写像)">
                <p>上半平面 <InlineMath math="H" /> から <InlineMath math="\mathbb{D}" /> への等角写像で <InlineMath math="i" /> を <InlineMath math="0" /> に写すものは、ケイリー変換と Theorem 8.5-1 より <InlineMath math="f(z) = e^{i\theta}(z - i)/(z + i)" /> の形である。<InlineMath math="f'(z) = e^{i\theta} \cdot 2i/(z + i)^2" /> なので <InlineMath math="f'(i) = e^{i\theta} \cdot 2i/(2i)^2 = e^{i\theta}/(2i) = -ie^{i\theta}/2" /> であり、これが正になるのは <InlineMath math="e^{i\theta} = i" /> のときである。よって <InlineMath math="f(z) = i(z - i)/(z + i)" /> である。また、帯 <InlineMath math="\{0 < \mathrm{Im}\, z < \pi\}" /> は <InlineMath math="e^z" /> により <InlineMath math="H" /> に写り（Example 8.1-4）、扇形 <InlineMath math="S_{\pi/n}" /> は <InlineMath math="z^n" /> により <InlineMath math="H" /> に写り（Proposition 8.3-1）、上半円板は <InlineMath math="((1 + z)/(1 - z))^2" /> により <InlineMath math="H" /> に写る（Example 8.3-3）。これらにケイリー変換を合成すると、いずれも <InlineMath math="\mathbb{D}" /> と等角同値であることが具体的に確かめられる。</p>

            </ContentBox>

            <p className="leading-relaxed">定理が保証するのは存在であり、写像の具体的な式までは教えてくれません。</p>

            <p>
                最後に、リーマンの写像定理の意義と限界について述べます。
            </p>

            <ContentBox type="remark" title="定理の意義と限界">
                <p>リーマンの写像定理により、<InlineMath math="\mathbb{C}" /> 以外の単連結領域はすべて単位円板と等角同値であり、その上の正則関数の問題は単位円板上の問題に帰着されます。ただし、定理は写像の存在を保証するだけで、一般の領域について写像を具体的な式で与えるものではありません。多角形の内部については、シュワルツ＝クリストッフェルの公式という積分表示が知られています。また、単連結でない領域では状況がまったく異なります。たとえば円環 <InlineMath math="\{r < |z| < 1\}" /> どうしは、半径の比 <InlineMath math="r" /> が異なれば等角同値でないことが知られており、領域の「形」が等角写像で消せない量（モジュラス）をもつようになります。</p>

            </ContentBox>

            <p>
                本節の要点をまとめます。
            </p>

            <ContentBox type="note" title="§8.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>単位円板の自己等角写像は <InlineMath math="e^{i\theta}(z - a)/(1 - \overline{a}z)" /> の形のものに限る（シュワルツの補題による）。</li>
                    <li><InlineMath math="\mathbb{C}" /> はリウヴィルの定理により単位円板と等角同値でない。</li>
                    <li>リーマンの写像定理：<InlineMath math="\mathbb{C}" /> と異なる単連結領域 <InlineMath math="U" /> と <InlineMath math="a \in U" /> に対し、<InlineMath math="f(a) = 0" />、<InlineMath math="f'(a) > 0" /> を満たす等角写像 <InlineMath math="f : U \to \mathbb{D}" /> がただ1つ存在する。</li>
                    <li>上半平面・帯・扇形・半円板などは、具体的な写像の合成で単位円板に写せる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
