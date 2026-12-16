import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig6_3_1, Fig6_3_2 } from '../figures/Figures';

export default function ConstructibilityOfRegularPolygons() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                正三角形、正方形、正五角形、正六角形は定規とコンパスで作図できますが、正七角形は作図できません。どの正多角形が作図できるかという問題は、19 歳のガウスによって解決されました。この節では、§1.4 の作図可能数の理論と円分体のガロア群を組み合わせて、この問題に完全な答えを与えます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">作図可能性とガロア群</h2>

            <p className="leading-relaxed">
                Theorem 1.4-1 は作図可能性の必要条件でした。ガロア理論を使うと、十分条件が得られます。ガロア群が 2 群なら、拡大は 2 次拡大の塔に分解できるからです。
            </p>

            <ContentBox type="theorem" title="Theorem 6.3-1 (2 冪次のガロア拡大と作図)">
                <p><InlineMath math="K \subset \mathbb{C}" /> とし、<InlineMath math="K/\mathbb{Q}" /> がガロア拡大で <InlineMath math="[K : \mathbb{Q}]" /> が 2 の冪であるとする。このとき <InlineMath math="K" /> の元はすべて作図可能である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="G = \mathrm{Gal}(K/\mathbb{Q})" />、<InlineMath math="|G| = 2^m" /> とする。位数 <InlineMath math="2^k" /> の群は位数 <InlineMath math="2^{k-1}" /> の部分群をもつ（3-8 群論II の Theorem 3.2-1）ので、これを繰り返して部分群の列</p>
                <BlockMath math="G = G_0 \supset G_1 \supset \cdots \supset G_m = \{\mathrm{id}\}" />
                <p>で各 <InlineMath math="[G_i : G_{i+1}] = 2" /> となるものがとれる。<InlineMath math="K_i = K^{G_i}" /> とおくと、ガロアの基本定理より <InlineMath math="\mathbb{Q} = K_0 \subset K_1 \subset \cdots \subset K_m = K" /> で、<InlineMath math="[K_{i+1} : K_i] = [G_i : G_{i+1}] = 2" /> である。</p>
                <p className="mt-2"><InlineMath math="K_i \subset \mathcal{C}" /> を <InlineMath math="i" /> についての帰納法で示す。<InlineMath math="K_0 = \mathbb{Q} \subset \mathcal{C}" /> である。<InlineMath math="K_i \subset \mathcal{C}" /> とし、<InlineMath math="\beta \in K_{i+1} \setminus K_i" /> をとると、<InlineMath math="K_{i+1} = K_i(\beta)" /> で、<InlineMath math="\beta" /> の最小多項式は <InlineMath math="x^2 + bx + c" />（<InlineMath math="b, c \in K_i" />）の形である。解の公式より <InlineMath math="\beta = (-b \pm \delta)/2" />（<InlineMath math="\delta^2 = b^2 - 4c" />）なので、<InlineMath math="K_{i+1} = K_i(\delta)" /> である。Proposition 1.4-1 より <InlineMath math="\mathcal{C}" /> は平方根で閉じた体なので <InlineMath math="\delta \in \mathcal{C}" /> であり、<InlineMath math="K_{i+1} \subset \mathcal{C}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                単位円に内接し <InlineMath math="1" /> を頂点にもつ正 <InlineMath math="n" /> 角形の頂点は <InlineMath math="\zeta_n^k" /> なので、正 <InlineMath math="n" /> 角形が作図できることは <InlineMath math="\zeta_n \in \mathcal{C}" /> と同値です（<InlineMath math="\mathcal{C}" /> は体なので、<InlineMath math="\zeta_n" /> が作図できれば冪もすべて作図できます）。正五角形で定理を確かめます。
            </p>

            <ContentBox type="example" title="Example 6.3-1 (正五角形)">
                <p><InlineMath math="\mathbb{Q}(\zeta_5)/\mathbb{Q}" /> はガロア拡大で、次数 <InlineMath math="\varphi(5) = 4" /> は 2 の冪なので、Theorem 6.3-1 より <InlineMath math="\zeta_5" /> は作図可能であり、正五角形は作図できる。証明の塔は、ガロア群 <InlineMath math="\langle\sigma_2\rangle \cong \mathbb{Z}/4\mathbb{Z}" /> の部分群の列 <InlineMath math="\langle\sigma_2\rangle \supset \langle\sigma_4\rangle \supset \{\mathrm{id}\}" /> に対応する</p>
                <BlockMath math="\mathbb{Q} \subset \mathbb{Q}(\sqrt{5}) \subset \mathbb{Q}(\zeta_5)" />
                <p>である（Example 5.5-5）。1 段目で <InlineMath math="\zeta_5 + \zeta_5^{-1} = (\sqrt{5} - 1)/2" /> が得られ、2 段目で <InlineMath math="\zeta_5" /> を 2 次方程式 <InlineMath math="x^2 - \frac{\sqrt{5} - 1}{2}x + 1 = 0" /> の根として得る。</p>
            </ContentBox>

            <Figure label="Figure 6.3-1" caption={<>正五角形と <InlineMath math="\cos(2\pi/5)" />。</>}>
                <Fig6_3_1 />
            </Figure>

            <p className="leading-relaxed">
                Theorem 1.4-1 と Theorem 6.3-1 を合わせると、正多角形の作図可能性が完全に決定されます。
            </p>

            <ContentBox type="theorem" title="Theorem 6.3-2 (ガウス＝ヴァンツェルの定理)">
                <p><InlineMath math="n \geq 3" /> について、次の 3 条件は同値である。</p>
                <p className="mt-2">(1) 正 <InlineMath math="n" /> 角形は定規とコンパスで作図できる。</p>
                <p className="mt-2">(2) <InlineMath math="\varphi(n)" /> は 2 の冪である。</p>
                <p className="mt-2">(3) <InlineMath math="n = 2^k p_1 p_2 \cdots p_r" />（<InlineMath math="k \geq 0" />、<InlineMath math="p_i" /> は相異なる<b>フェルマー素数</b>、すなわち <InlineMath math="2^{2^j} + 1" /> の形の素数）と書ける。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\Rightarrow" /> (2)：<InlineMath math="\zeta_n \in \mathcal{C}" /> なので、Theorem 1.4-1 より <InlineMath math="[\mathbb{Q}(\zeta_n) : \mathbb{Q}]" /> は 2 の冪であり、Theorem 6.2-1 よりこれは <InlineMath math="\varphi(n)" /> に等しい。</p>
                <p className="mt-2">(2) <InlineMath math="\Rightarrow" /> (1)：<InlineMath math="\mathbb{Q}(\zeta_n)/\mathbb{Q}" /> は次数 <InlineMath math="\varphi(n)" /> のガロア拡大なので、Theorem 6.3-1 より <InlineMath math="\zeta_n \in \mathcal{C}" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="\iff" /> (3)：<InlineMath math="\displaystyle n = 2^k \prod_i p_i^{e_i}" />（<InlineMath math="p_i" /> は相異なる奇素数、<InlineMath math="e_i \geq 1" />）と素因数分解すると、オイラー関数の公式（整数論）より</p>
                <BlockMath math="\varphi(n) = \varphi(2^k) \prod_i p_i^{e_i - 1}(p_i - 1)" />
                <p>であり、<InlineMath math="\varphi(2^k)" /> は 2 の冪である。よって <InlineMath math="\varphi(n)" /> が 2 の冪であることは、すべての <InlineMath math="e_i = 1" /> かつ <InlineMath math="p_i - 1" /> が 2 の冪であることと同値である。最後に、<InlineMath math="p = 2^a + 1" />（<InlineMath math="a \geq 1" />）が素数なら <InlineMath math="a" /> は 2 の冪であることを示す。<InlineMath math="a = bc" />（<InlineMath math="c > 1" /> は奇数）と書けたとすると、奇数 <InlineMath math="c" /> について <InlineMath math="y + 1 \mid y^c + 1" /> なので、<InlineMath math="y = 2^b" /> として <InlineMath math="2^b + 1 \mid 2^a + 1" /> となる。<InlineMath math="1 < 2^b + 1 < 2^a + 1" /> なので <InlineMath math="p" /> が素数であることに反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                定理を使って、小さな正多角形の作図可能性を判定します。
            </p>

            <ContentBox type="example" title="Example 6.3-2 (作図できる正多角形とできない正多角形)">
                <p>(1) <InlineMath math="\varphi(7) = 6" />、<InlineMath math="\varphi(9) = 6" /> は 2 の冪でないので、正七角形と正九角形は作図できない。正九角形が作図できないことは、<InlineMath math="60^\circ" /> の三等分ができないこと（Example 1.4-4）からも従う。</p>
                <p className="mt-2">(2) <InlineMath math="\varphi(15) = 8" />、<InlineMath math="\varphi(17) = 16" />、<InlineMath math="\varphi(12) = 4" /> なので、正十五角形、正十七角形、正十二角形は作図できる。</p>
                <p className="mt-2">(3) <InlineMath math="n \leq 20" /> で作図できるのは <InlineMath math="n = 3, 4, 5, 6, 8, 10, 12, 15, 16, 17, 20" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">正 17 角形の作図</h2>

            <p className="leading-relaxed">
                ガウスは、正 17 角形の頂点が 2 次方程式を 4 回解くことで求められることを示しました。Theorem 6.3-1 の証明の塔を、具体的な数で書き下してみます。以下 <InlineMath math="\zeta = \zeta_{17}" /> とします。
            </p>

            <ContentBox type="example" title="Example 6.3-3 (正 17 角形の第 1 段)">
                <p><InlineMath math="(\mathbb{Z}/17\mathbb{Z})^\times" /> は <InlineMath math="3" /> で生成される位数 16 の巡回群である（<InlineMath math="3" /> の冪は <InlineMath math="3, 9, 10, 13, 5, 15, 11, 16, \ldots" /> と 16 個すべてを動く）。指数 2 の部分群は平方剰余の全体 <InlineMath math="Q = \{1, 2, 4, 8, 9, 13, 15, 16\}" /> で、その固定体は 2 次体である。<b>ガウス周期</b></p>
                <BlockMath math="\eta_0 = \sum_{k \in Q} \zeta^k, \quad \eta_1 = \sum_{k \notin Q} \zeta^k" />
                <p>を考えると、<InlineMath math="\eta_0" /> は <InlineMath math="Q" /> に対応する部分群で固定される。<InlineMath math="\eta_0 + \eta_1" /> は 1 以外の 1 の 17 乗根の和なので <InlineMath math="-1" /> である。また積 <InlineMath math="\eta_0\eta_1" /> を展開すると 64 個の項 <InlineMath math="\zeta^{a+b}" /> が現れ、<InlineMath math="1, \ldots, 16" /> の各指数がちょうど 4 回ずつ現れるので <InlineMath math="\eta_0\eta_1 = 4(\eta_0 + \eta_1) = -4" /> である。よって <InlineMath math="\eta_0, \eta_1" /> は <InlineMath math="x^2 + x - 4 = 0" /> の根で、</p>
                <BlockMath math="\eta_0 = \frac{-1 + \sqrt{17}}{2}, \quad \eta_1 = \frac{-1 - \sqrt{17}}{2}" />
                <p>である（<InlineMath math="\eta_0 = 2(\cos\frac{2\pi}{17} + \cos\frac{4\pi}{17} + \cos\frac{8\pi}{17} + \cos\frac{16\pi}{17}) \approx 1.56 > 0" /> から符号が決まる）。</p>
            </ContentBox>

            <Figure label="Figure 6.3-2" caption={<>1 の原始 17 乗根と、平方剰余 <InlineMath math="Q" /> に対応するガウス周期の項の振り分け。</>}>
                <Fig6_3_2 />
            </Figure>

            <p className="leading-relaxed">つぎに、2 段目以降の 2 次方程式を順に立てます。</p>

            <ContentBox type="example" title="Example 6.3-4 (正 17 角形の第 2 段以降)">
                <p>位数 4 の部分群 <InlineMath math="\{1, 4, 13, 16\}" /> の剰余類で 4 項ずつの周期を作る。</p>
                <BlockMath math="\begin{aligned} \xi_0 &= \zeta + \zeta^4 + \zeta^{13} + \zeta^{16}, \\ \xi_2 &= \zeta^2 + \zeta^8 + \zeta^9 + \zeta^{15} \end{aligned}" />
                <p>とおくと、<InlineMath math="\xi_0 + \xi_2 = \eta_0" />、<InlineMath math="\xi_0\xi_2 = -1" /> なので、<InlineMath math="\xi_0" /> は <InlineMath math="x^2 - \eta_0 x - 1 = 0" /> の大きい方の根である。同様に <InlineMath math="\xi_1 = \zeta^3 + \zeta^5 + \zeta^{12} + \zeta^{14}" /> は <InlineMath math="x^2 - \eta_1 x - 1 = 0" /> の根として求まる。最後に、<InlineMath math="\lambda = \zeta + \zeta^{16} = 2\cos\frac{2\pi}{17}" /> と <InlineMath math="\mu = \zeta^4 + \zeta^{13}" /> は</p>
                <BlockMath math="\lambda + \mu = \xi_0, \quad \lambda\mu = \xi_1" />
                <p>を満たすので、<InlineMath math="x^2 - \xi_0 x + \xi_1 = 0" /> の大きい方の根として <InlineMath math="2\cos(2\pi/17)" /> が得られる。こうして <InlineMath math="\cos(2\pi/17)" /> は平方根の入れ子で表され、正 17 角形が作図できる。数値的には <InlineMath math="\xi_0 \approx 2.049" />、<InlineMath math="\xi_1 \approx 0.344" />、<InlineMath math="2\cos(2\pi/17) \approx 1.865" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ガウス＝ヴァンツェルの定理は、作図可能な正多角形をフェルマー素数に帰着させました。
            </p>

            <ContentBox type="remark" title="フェルマー素数">
                <p>フェルマーは <InlineMath math="F_j = 2^{2^j} + 1" /> がすべて素数であると予想しましたが、知られているフェルマー素数は <InlineMath math="F_0 = 3" />、<InlineMath math="F_1 = 5" />、<InlineMath math="F_2 = 17" />、<InlineMath math="F_3 = 257" />、<InlineMath math="F_4 = 65537" /> の 5 つだけです。オイラーは <InlineMath math="F_5 = 4294967297 = 641 \times 6700417" /> を示しました。したがって、奇数角の作図可能な正多角形は、知られている限り <InlineMath math="2^5 - 1 = 31" /> 種類しかありません（5 つのフェルマー素数の空でない部分集合の積）。ガウスは 1796 年、19 歳のときに正 17 角形の作図可能性を発見し、これがきっかけで数学者の道を選んだといわれています。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節の内容をまとめます。
            </p>

            <ContentBox type="note" title="§6.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\mathbb{C}" /> に含まれる 2 冪次のガロア拡大の元は作図可能である。2 群の部分群の列が 2 次拡大の塔を与える。</li>
                    <li>正 <InlineMath math="n" /> 角形が作図できる <InlineMath math="\iff" /> <InlineMath math="\varphi(n)" /> が 2 の冪 <InlineMath math="\iff" /> <InlineMath math="n" /> は 2 の冪と相異なるフェルマー素数の積（ガウス＝ヴァンツェル）。</li>
                    <li>正 17 角形は、ガウス周期を使って 2 次方程式を順に解くことで作図できる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
