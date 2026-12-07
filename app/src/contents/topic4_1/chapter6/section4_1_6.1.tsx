import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function InnerProductSpaces() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">ノルムは長さを測りますが、角度は測れません。角度、とくに直交の概念を与えるのが内積です。内積をもつ空間では、ユークリッド幾何の多くがそのまま使えます。本章と次章では、そのような空間を調べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">内積の公理</h2>
            <p className="leading-relaxed">2-1 線形代数学II で扱った内積を、無限次元の場合も含めて改めて定義します。</p>

            <ContentBox type="definition" title="Definition 6.1-1 (内積空間)">
                <p><InlineMath math="\mathbb{K}" /> 上のベクトル空間 <InlineMath math="H" /> の関数 <InlineMath math="\langle \cdot, \cdot \rangle : H \times H \to \mathbb{K}" /> が次の3条件を満たすとき、<b>内積（inner product）</b>といい、<InlineMath math="H" /> を<b>内積空間（inner product space）</b>、または<b>前ヒルベルト空間（pre-Hilbert space）</b>という。内積は <InlineMath math="(x, y)" /> とも書く。</p>
                <p>(1) 第1変数について線形である。</p>
                <BlockMath math="\langle \alpha x + \beta y, z \rangle = \alpha\langle x, z\rangle + \beta\langle y, z \rangle" />
                <p>(2) 共役対称である。</p>
                <BlockMath math="\langle y, x \rangle = \overline{\langle x, y \rangle}" />
                <p>(3)</p>
                <BlockMath math="\langle x, x \rangle \ge 0" />
                <p>であり、<InlineMath math="\langle x, x \rangle = 0" /> となるのは <InlineMath math="x = 0" /> に限る。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.1-1 (有限次元の内積)">
                <p><InlineMath math="\mathbb{C}^n" /> の標準内積は <InlineMath math="\displaystyle \langle x, y \rangle = \sum_i x_i \overline{y_i}" /> である。正定値エルミート行列 <InlineMath math="A" /> に対し <InlineMath math="\langle x, y \rangle_A = \langle Ax, y\rangle" /> も内積になる。<InlineMath math="x = (1, i)" /> では標準内積で <InlineMath math="\langle x, x\rangle = 2" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">(1) と (2) から、第2変数については共役線形、すなわち <InlineMath math="\langle x, \alpha y \rangle = \overline{\alpha}\langle x, y\rangle" /> となります。実の場合は双線形です。物理学では、第1変数を共役線形とする流儀が普通です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">関数と数列の内積</h2>
            <p className="leading-relaxed">無限次元の代表例は、2乗可積分な関数の空間です。</p>

            <ContentBox type="definition" title="Definition 6.1-2 (2乗総和可能数列と2乗可積分関数の内積)">
                <p><InlineMath math="\ell^2" /> と <InlineMath math="L^2(\mu)" /> の内積を、それぞれ次で定める。</p>
                <BlockMath math="\begin{aligned} \langle x, y \rangle &= \sum_{n=1}^\infty x_n \overline{y_n}, \\ \langle f, g \rangle &= \int f \overline{g}\,d\mu \end{aligned}" />
            </ContentBox>

            <ContentBox type="example" title="Example 6.1-2 (三角関数の直交)">
                <p><InlineMath math="L^2(0, 2\pi)" /> で <InlineMath math="e_n(t) = e^{int}" /> とすると、<InlineMath math="m \ne n" /> で</p>
                <BlockMath math="\langle e_m, e_n \rangle = \int_0^{2\pi} e^{i(m-n)t}\,dt = 0" />
                <p>であり、<InlineMath math="\langle e_n, e_n \rangle = 2\pi" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">和や積分が絶対収束することは、<InlineMath math="|ab| \le (|a|^2 + |b|^2)/2" /> からわかります。次の例は、重みをつけた内積です。</p>

            <ContentBox type="example" title="Example 6.1-3 (重み付き空間)">
                <p><InlineMath math="(a,b)" /> 上の正の可測関数 <InlineMath math="w" /> に対し、<InlineMath math="\displaystyle \langle f, g\rangle_w = \int_a^b f\overline{g}\,w\,dt" /> は内積である。<InlineMath math="L^2(\mu)" />（<InlineMath math="d\mu = w\,dt" />）の場合にあたる。ルジャンドル多項式は <InlineMath math="w = 1" /> の <InlineMath math="(-1,1)" />、エルミート多項式は <InlineMath math="w = e^{-t^2}" /> の <InlineMath math="\mathbb{R}" /> で直交する。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">内積から定まるノルム</h2>
            <p className="leading-relaxed">内積があれば、<InlineMath math="\|x\| = \sqrt{\langle x, x\rangle}" /> とおくのが自然です。ノルムになることの確認には、次節のコーシー＝シュワルツの不等式が必要なので、ここでは展開公式を準備します。</p>

            <ContentBox type="proposition" title="Proposition 6.1-1 (展開公式)">
                <p>内積空間で <InlineMath math="\|x\| = \sqrt{\langle x,x \rangle}" /> とおくと、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} \|x + y\|^2 &= \|x\|^2 + 2\,\mathrm{Re}\,\langle x, y \rangle \\ &\quad + \|y\|^2 \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>線形性と共役対称性より、<InlineMath math="\langle x+y, x+y\rangle = \langle x,x\rangle + \langle x,y\rangle + \langle y,x\rangle + \langle y,y\rangle" /> であり、<InlineMath math="\langle x,y\rangle + \langle y,x\rangle = 2\,\mathrm{Re}\,\langle x,y\rangle" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">直交する2つのベクトルでは交差項が消え、次の系が得られます。</p>

            <ContentBox type="corollary" title="Corollary 6.1-1 (ピタゴラスの定理)">
                <p><InlineMath math="\langle x, y\rangle = 0" /> ならば、次が成り立つ。</p>
                <BlockMath math="\|x+y\|^2 = \|x\|^2 + \|y\|^2" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Proposition 6.1-1 で <InlineMath math="\mathrm{Re}\,\langle x,y\rangle = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">ここまでの準備のもとで、次節では内積からノルムが定まることを確かめます。</p>

            <ContentBox type="remark" title="内積と量子力学">
                <p>量子力学では、系の状態を内積空間の長さ <InlineMath math="1" /> のベクトルで表し、<InlineMath math="|\langle \psi, \varphi \rangle|^2" /> を「状態 <InlineMath math="\psi" /> が状態 <InlineMath math="\varphi" /> として観測される確率」と解釈します。内積の完備な空間、すなわちヒルベルト空間は、量子力学の数学的な舞台です。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§6.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>内積は、線形性・共役対称性・正定値性をもつ（Definition 6.1-1）。</li>
                    <li><InlineMath math="\mathbb{K}^n" />、<InlineMath math="\ell^2" />、<InlineMath math="L^2(\mu)" />、重み付き空間が基本例である。</li>
                    <li><InlineMath math="\|x\|^2 = \langle x,x\rangle" /> とおくと展開公式とピタゴラスの定理が成り立つ。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
