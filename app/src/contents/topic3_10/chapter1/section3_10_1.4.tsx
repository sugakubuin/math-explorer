import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig1_4_1 } from '../figures/Figures';

export default function ConstructibleNumbers() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                古代ギリシャ以来、「定規とコンパスだけで作図できるか」という問題が数多く研究されてきました。立方体の体積を 2 倍にする辺の長さ、任意の角の三等分、円と同じ面積の正方形は、2000 年以上解けなかった有名な問題です。この節では作図を体の拡大の言葉に翻訳し、これらの作図が不可能であることを拡大次数の計算で示します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">作図可能数の体</h2>

            <p className="leading-relaxed">
                平面を複素数平面 <InlineMath math="\mathbb{C}" /> と同一視し、2 点 <InlineMath math="0, 1" /> から出発して、定規（2 点を通る直線を引く）とコンパス（中心と円周上の 1 点を指定して円を描く）で得られる点を考えます。
            </p>

            <ContentBox type="definition" title="Definition 1.4-1 (作図可能数)">
                <p>集合 <InlineMath math="S \subset \mathbb{C}" /> に対し、次の 2 種類の図形を <InlineMath math="S" /> から引ける図形という。</p>
                <p className="mt-2">(a) <InlineMath math="S" /> の相異なる 2 点を通る直線。</p>
                <p className="mt-2">(b) <InlineMath math="S" /> の点を中心とし、<InlineMath math="S" /> の別の点を通る円。</p>
                <p className="mt-2"><InlineMath math="S_0 = \{0, 1\}" /> から始めて、<InlineMath math="S_k" /> から引ける相異なる 2 つの図形の交点を 1 つ加えて <InlineMath math="S_{k+1}" /> を作る操作を有限回繰り返したとき、現れる点を<b>作図可能数（constructible number）</b>という。作図可能数全体の集合を <InlineMath math="\mathcal{C}" /> と書く。実数 <InlineMath math="a" /> が作図可能であることは、長さ <InlineMath math="|a|" /> の線分が単位の長さから作図できることにあたる。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.4-1 (基本的な作図)">
                <p>(1) <InlineMath math="0" /> を中心に <InlineMath math="1" /> を通る円は、実軸（<InlineMath math="0" /> と <InlineMath math="1" /> を通る直線）と <InlineMath math="-1" /> で交わる。<InlineMath math="-1" /> を中心に <InlineMath math="1" /> を通る円と、<InlineMath math="1" /> を中心に <InlineMath math="-1" /> を通る円（ともに半径 2）は <InlineMath math="\pm\sqrt{3}\,i" /> で交わり、この 2 点を通る直線は虚軸である。虚軸と単位円の交点として <InlineMath math="\pm i \in \mathcal{C}" /> を得る。</p>
                <p className="mt-2">(2) <InlineMath math="i" /> を中心に <InlineMath math="0" /> を通る円と、<InlineMath math="1" /> を中心に <InlineMath math="0" /> を通る円は、<InlineMath math="0" /> と <InlineMath math="1 + i" /> で交わる。<InlineMath math="0" /> を中心に <InlineMath math="1 + i" /> を通る円は半径 <InlineMath math="\sqrt{2}" /> で、実軸と <InlineMath math="\pm\sqrt{2}" /> で交わる。よって <InlineMath math="\sqrt{2} \in \mathcal{C}" /> である。これは単位正方形の対角線の作図にあたる。</p>
                <p className="mt-2">(3) <InlineMath math="0" /> と <InlineMath math="1 + i" /> を通る直線と、<InlineMath math="1" /> と <InlineMath math="i" /> を通る直線の交点として、正方形の中心 <InlineMath math="(1 + i)/2 \in \mathcal{C}" /> を得る。</p>
            </ContentBox>

            <Figure label="Figure 1.4-1" caption={<>基本的な作図。単位円と、<InlineMath math="-1" /> を中心とする半径 <InlineMath math="2" /> の円、<InlineMath math="1" /> を中心とする半径 <InlineMath math="2" /> の円。後者の 2 円は <InlineMath math="\pm\sqrt{3}\,i" /> で交わり、その 2 点を通る直線が虚軸である。</>}>
                <Fig1_4_1 />
            </Figure>

            <p className="leading-relaxed">
                作図可能数は四則演算と平方根で閉じています。証明では、中学校で学ぶ次の作図を自由に使います。2 点の垂直二等分線（2 点をそれぞれ中心とし他方を通る 2 円の交点を結ぶ）、直線上の点での垂線、直線外の点からの垂線、そして垂線を 2 回引くことによる平行線の作図です。
            </p>

            <ContentBox type="proposition" title="Proposition 1.4-1 (作図可能数の性質)">
                <p>(1) <InlineMath math="z \in \mathcal{C} \iff \mathrm{Re}\,z \in \mathcal{C}" /> かつ <InlineMath math="\mathrm{Im}\,z \in \mathcal{C}" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="\mathcal{C}" /> は <InlineMath math="\mathbb{C}" /> の部分体であり、複素共役で閉じている。</p>
                <p className="mt-2">(3) <InlineMath math="z \in \mathcal{C}" /> なら、<InlineMath math="w^2 = z" /> となる <InlineMath math="w" /> はすべて <InlineMath math="\mathcal{C}" /> に属する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>実軸と虚軸は Example 1.4-1 より引ける。実数 <InlineMath math="b \in \mathcal{C}" /> について、<InlineMath math="0" /> を中心に <InlineMath math="b" /> を通る円は虚軸と <InlineMath math="\pm bi" /> で交わるので <InlineMath math="bi \in \mathcal{C}" /> であり、逆に <InlineMath math="bi \in \mathcal{C}" /> なら <InlineMath math="b \in \mathcal{C}" /> である。</p>
                <p className="mt-2">(1) <InlineMath math="z \in \mathcal{C}" /> から実軸・虚軸に下ろした垂線の足は <InlineMath math="\mathrm{Re}\,z" /> と <InlineMath math="(\mathrm{Im}\,z)\,i" /> なので、上の注意から <InlineMath math="\mathrm{Re}\,z, \mathrm{Im}\,z \in \mathcal{C}" /> である。逆に実数 <InlineMath math="a, b \in \mathcal{C}" /> なら、<InlineMath math="a" /> を通る実軸の垂線と <InlineMath math="bi" /> を通る虚軸の垂線の交点が <InlineMath math="a + bi" /> である。</p>
                <p className="mt-2">(2) (1) により、実数の作図可能数 <InlineMath math="\mathcal{C} \cap \mathbb{R}" /> が四則演算で閉じていることを示せばよい。複素数の四則演算は実部と虚部の四則演算で書け、複素共役は <InlineMath math="a + bi \mapsto a - bi" /> だからである。実数 <InlineMath math="a, b \in \mathcal{C}" /> とする。</p>
                <p className="mt-2">（和と差）<InlineMath math="0" /> を中心に <InlineMath math="b" /> を通る円と実軸の交点から <InlineMath math="-b \in \mathcal{C}" /> である。<InlineMath math="a \neq b" /> なら、<InlineMath math="a" /> と <InlineMath math="b" /> の垂直二等分線と実軸の交点 <InlineMath math="m = (a + b)/2" /> を作り、<InlineMath math="m" /> を中心に <InlineMath math="0" /> を通る円と実軸の交点として <InlineMath math="2m = a + b" /> を得る（<InlineMath math="m = 0" /> なら <InlineMath math="a + b = 0" />）。<InlineMath math="a = b" /> のときは、<InlineMath math="a" /> を中心に <InlineMath math="0" /> を通る円から <InlineMath math="2a" /> を得る。</p>
                <p className="mt-2">（積と逆数）符号は上で調整できるので <InlineMath math="a, b > 0" /> としてよい。<InlineMath math="1" /> と <InlineMath math="bi" /> を通る直線に平行で <InlineMath math="a" /> を通る直線を引くと、相似な直角三角形により虚軸と <InlineMath math="abi" /> で交わる。また <InlineMath math="a" /> と <InlineMath math="i" /> を通る直線に平行で <InlineMath math="1" /> を通る直線は、虚軸と <InlineMath math="i/a" /> で交わる。よって <InlineMath math="ab, 1/a \in \mathcal{C}" /> である。</p>
                <p className="mt-2">(3) まず実数 <InlineMath math="a > 0" /> について <InlineMath math="\sqrt{a} \in \mathcal{C}" /> を示す。<InlineMath math="-1" /> と <InlineMath math="a" /> の中点 <InlineMath math="c = (a - 1)/2" /> を中心に <InlineMath math="a" /> を通る円（半径 <InlineMath math="(a + 1)/2" />）は虚軸と <InlineMath math="yi" /> で交わり、</p>
                <BlockMath math="y^2 = \Bigl(\frac{a + 1}{2}\Bigr)^2 - \Bigl(\frac{a - 1}{2}\Bigr)^2 = a" />
                <p>なので <InlineMath math="y = \pm\sqrt{a}" /> である。一般の <InlineMath math="z = a + bi \in \mathcal{C}" /> では、<InlineMath math="r = |z| = \sqrt{a^2 + b^2} \in \mathcal{C}" /> を用いて</p>
                <BlockMath math="w = \sqrt{\frac{r + a}{2}} + \varepsilon \sqrt{\frac{r - a}{2}}\, i" />
                <p>（<InlineMath math="\varepsilon" /> は <InlineMath math="b" /> と同じ符号、<InlineMath math="b = 0" /> なら <InlineMath math="1" />）とおくと、<InlineMath math="w^2 = a + \varepsilon \sqrt{r^2 - a^2}\, i = a + bi" /> である。<InlineMath math="r \pm a \geq 0" /> なので、(1)(2) と実数の平方根の作図から <InlineMath math="\pm w \in \mathcal{C}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                この命題により、有理数から出発して四則演算と平方根を繰り返して書ける数は、すべて作図可能です。
            </p>

            <ContentBox type="example" title="Example 1.4-2 (平方根の入れ子と正五角形)">
                <p>(1) <InlineMath math="\sqrt{1 + \sqrt{2}}" /> は、<InlineMath math="\sqrt{2} \in \mathcal{C}" />、<InlineMath math="1 + \sqrt{2} \in \mathcal{C}" />、その平方根、と順に作図できる。</p>
                <p className="mt-2">(2) <InlineMath math="c = \cos(2\pi/5)" /> は <InlineMath math="4c^2 + 2c - 1 = 0" /> を満たす（2 倍角・3 倍角の公式で <InlineMath math="\cos 2\theta = \cos 3\theta" />、<InlineMath math="\theta = 2\pi/5" /> を整理し、因子 <InlineMath math="c - 1" /> を除く）。よって</p>
                <BlockMath math="\cos\frac{2\pi}{5} = \frac{\sqrt{5} - 1}{4}" />
                <p>であり作図可能である。<InlineMath math="\sin(2\pi/5) = \sqrt{1 - c^2}" /> も作図可能なので、Proposition 1.4-1 (1) より <InlineMath math="e^{2\pi i/5} \in \mathcal{C}" /> となり、正五角形が作図できる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">作図可能性の必要条件と古典的作図問題</h2>

            <p className="leading-relaxed">
                作図の各段階で解く方程式は、高々 2 次です。このことから、作図可能数の拡大次数に強い制約がつきます。
            </p>

            <ContentBox type="theorem" title="Theorem 1.4-1 (作図可能性の必要条件)">
                <p><InlineMath math="z \in \mathcal{C}" /> なら、<InlineMath math="z" /> は <InlineMath math="\mathbb{Q}" /> 上代数的であり、<InlineMath math="[\mathbb{Q}(z) : \mathbb{Q}]" /> は <InlineMath math="2" /> の冪である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="z" /> に至る作図で現れる点を順に <InlineMath math="z_1 = 0, z_2 = 1, z_3, \ldots, z_N = z" /> とし、<InlineMath math="z_j = x_j + y_j i" />（<InlineMath math="x_j, y_j \in \mathbb{R}" />）と書く。実数体の塔</p>
                <BlockMath math="K_2 = \mathbb{Q}, \quad K_j = K_{j-1}(x_j, y_j) \ (j \geq 3)" />
                <p>を考え、<InlineMath math="[K_j : K_{j-1}] \in \{1, 2\}" /> を示す。</p>
                <p className="mt-2"><InlineMath math="K_{j-1}" /> に座標をもつ 2 点 <InlineMath math="(a_1, b_1), (a_2, b_2)" /> を通る直線の方程式 <InlineMath math="(b_2 - b_1)(x - a_1) - (a_2 - a_1)(y - b_1) = 0" /> は <InlineMath math="K_{j-1}" /> 係数の 1 次式である。<InlineMath math="(a, b)" /> を中心に <InlineMath math="(c, d)" /> を通る円の方程式は</p>
                <BlockMath math="x^2 + y^2 - 2ax - 2by + e = 0" />
                <p>（<InlineMath math="e = a^2 + b^2 - (c - a)^2 - (d - b)^2 \in K_{j-1}" />）の形である。</p>
                <p className="mt-2">(i) 2 直線の交点なら、<InlineMath math="K_{j-1}" /> 係数の連立 1 次方程式の解なので <InlineMath math="x_j, y_j \in K_{j-1}" /> である。</p>
                <p className="mt-2">(ii) 直線と円の交点なら、直線の式で <InlineMath math="y = \lambda x + \mu" />（または <InlineMath math="x = \mu" />）と表して円の式に代入すると、<InlineMath math="x_j" />（または <InlineMath math="y_j" />）は <InlineMath math="K_{j-1}" /> 係数の <InlineMath math="0" /> でない 2 次以下の多項式の根になる（2 次の係数は <InlineMath math="1 + \lambda^2 \neq 0" /> または <InlineMath math="1" />）。もう一方の座標は 1 次式で表されるので、<InlineMath math="[K_j : K_{j-1}] \leq 2" /> である。</p>
                <p className="mt-2">(iii) 2 円の交点なら、2 つの円の方程式の差は <InlineMath math="K_{j-1}" /> 係数の 1 次式で（同心の異なる円は交わらないので <InlineMath math="0" /> でない）、交点はこの直線と一方の円の交点になり、(ii) に帰着する。</p>
                <p className="mt-2">連鎖律より <InlineMath math="[K_N : \mathbb{Q}] = 2^s" /> の形である。<InlineMath math="z = x_N + y_N i \in K_N(i)" /> であり、<InlineMath math="i" /> は <InlineMath math="x^2 + 1" /> の根なので <InlineMath math="[K_N(i) : K_N] \leq 2" />、よって <InlineMath math="[K_N(i) : \mathbb{Q}]" /> も 2 の冪である。<InlineMath math="z" /> は有限次拡大の元なので代数的であり（Theorem 1.2-1）、Corollary 1.1-1 (1) より <InlineMath math="[\mathbb{Q}(z) : \mathbb{Q}]" /> は 2 の冪の約数、すなわち 2 の冪である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                この定理から、古典的な作図問題の不可能性がただちに従います。まず立方倍積問題です。
            </p>

            <ContentBox type="example" title="Example 1.4-3 (立方倍積問題)">
                <p>体積 1 の立方体の 2 倍の体積をもつ立方体の辺の長さは <InlineMath math="\sqrt[3]{2}" /> である。Example 1.3-2 より <InlineMath math="[\mathbb{Q}(\sqrt[3]{2}) : \mathbb{Q}] = 3" /> は 2 の冪でないので、Theorem 1.4-1 より <InlineMath math="\sqrt[3]{2} \notin \mathcal{C}" /> である。よって、定規とコンパスで立方体を倍積することはできない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                角の三等分は、特定の角について作図できれば十分なので、「すべての角が三等分できる」ことの反例を 1 つ挙げれば否定されます。
            </p>

            <ContentBox type="example" title="Example 1.4-4 (角の三等分問題)">
                <p><InlineMath math="60^\circ" /> の角は作図できる（<InlineMath math="e^{\pi i/3} = (1 + \sqrt{3}\,i)/2 \in \mathcal{C}" />）。これが三等分できたとすると <InlineMath math="e^{\pi i/9} \in \mathcal{C}" /> となり、Proposition 1.4-1 (1) より <InlineMath math="x = \cos 20^\circ \in \mathcal{C}" /> である。三倍角の公式 <InlineMath math="\cos 3\theta = 4\cos^3\theta - 3\cos\theta" /> に <InlineMath math="\theta = 20^\circ" /> を代入すると <InlineMath math="4x^3 - 3x = 1/2" />、すなわち</p>
                <BlockMath math="8x^3 - 6x - 1 = 0" />
                <p>である。<InlineMath math="y = 2x" /> とおくと <InlineMath math="y^3 - 3y - 1 = 0" /> となる。有理根定理（3-9 環論 の Proposition 8.2-1）より有理根の候補は <InlineMath math="\pm 1" /> だが、<InlineMath math="1 - 3 - 1 = -3" />、<InlineMath math="-1 + 3 - 1 = 1" /> なので有理根はない。3 次式は有理根をもたなければ既約なので、<InlineMath math="[\mathbb{Q}(y) : \mathbb{Q}] = 3" /> であり、<InlineMath math="\mathbb{Q}(x) = \mathbb{Q}(y)" /> も次数 3 である。Theorem 1.4-1 に反するので、<InlineMath math="60^\circ" /> は三等分できない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                Theorem 1.4-1 は必要条件であり、十分条件ではありません。最後にこの点と、3 つ目の古典問題について述べます。
            </p>

            <ContentBox type="remark" title="必要条件の限界と円積問題">
                <p>次数が 2 の冪であっても、作図可能とは限りません。たとえば <InlineMath math="x^4 - 4x + 2" /> はアイゼンシュタインの判定法で既約なので、その実根 <InlineMath math="\alpha" /> は <InlineMath math="[\mathbb{Q}(\alpha) : \mathbb{Q}] = 4" /> を満たしますが、<InlineMath math="\alpha" /> は作図できないことが知られています。作図可能性の正確な判定には、<InlineMath math="\mathbb{Q}(\alpha)" /> だけでなく、その「ガロア閉包」の次数を見る必要があります。§6.3 ではガロア理論を使って、2 の冪次のガロア拡大の元が作図可能であることを示し、正多角形の作図問題を完全に解決します。</p>
                <p className="mt-2">円と同じ面積の正方形を作る円積問題は、<InlineMath math="\sqrt{\pi}" /> の作図に帰着します。<InlineMath math="\sqrt{\pi} \in \mathcal{C}" /> なら <InlineMath math="\pi \in \mathcal{C}" /> となり、Theorem 1.4-1 より <InlineMath math="\pi" /> は代数的になりますが、リンデマンの定理によれば <InlineMath math="\pi" /> は超越数なので、円積問題も不可能です。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節の内容をまとめます。
            </p>

            <ContentBox type="note" title="§1.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="0, 1" /> から定規とコンパスで得られる点を作図可能数といい、その全体 <InlineMath math="\mathcal{C}" /> は複素共役と平方根で閉じた <InlineMath math="\mathbb{C}" /> の部分体である。</li>
                    <li>作図の各段階は高々 2 次の拡大なので、作図可能数 <InlineMath math="z" /> について <InlineMath math="[\mathbb{Q}(z) : \mathbb{Q}]" /> は 2 の冪である。</li>
                    <li>この必要条件から、立方倍積（<InlineMath math="\sqrt[3]{2}" />）と角の三等分（<InlineMath math="\cos 20^\circ" />）は作図できない。</li>
                    <li>円積問題の不可能性は <InlineMath math="\pi" /> の超越性から従う。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
