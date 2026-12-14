import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig1_2_1, Fig1_2_2, Fig1_2_3 } from '../figures/Figures';

export default function ConvexHullsAndPolarCones() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">与えられた点の集まりから、凸集合を作る操作を考えます。ここで現れる凸包と凸錐包は、有限個の点で集合を記述する基本の道具です。さらに、内積を使って錐の「裏側」にあたる極錐を定義します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">凸でない集合に対する問題も、まず凸な集合に広げてから考えることがあります。1次関数の最大値のように、広げても答えが変わらない量があるからです。このことが、凸包が役に立つ理由の1つです。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">凸包</h2>
            <p className="leading-relaxed">凸でない集合 <InlineMath math="S" /> を、できるだけ小さく広げて凸集合にします。凸集合の共通部分は凸なので、最小のものが存在します。</p>

            <ContentBox type="definition" title="Definition 1.2-1 (凸包)">
                <p>集合 <InlineMath math="S \subset \mathbb{R}^n" /> を含むすべての凸集合の共通部分を、<InlineMath math="S" /> の<b>凸包（convex hull）</b>といい、<InlineMath math="\mathrm{conv}\,S" /> または <InlineMath math="\mathrm{co}\,S" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-1 (3点と円周の凸包)">
                <p>同一直線上にない3点の凸包は、それらを頂点とする三角形（内部を含む）である。<InlineMath math="\mathbb{R}^2" /> の単位円周の凸包は、閉単位円板である。</p>
            </ContentBox>

            <Figure label="Figure 1.2-1" caption={<>3 点の凸包と、円周の凸包。</>}>
                <Fig1_2_1 />
            </Figure>
            <p className="leading-relaxed">定義は「外側から」ですが、「内側から」点を作る表示もできます。</p>

            <ContentBox type="theorem" title="Theorem 1.2-1 (凸包の表示)">
                <p><InlineMath math="\mathrm{conv}\,S" /> は、<InlineMath math="S" /> の有限個の点の凸結合の全体に一致する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>右辺の集合を <InlineMath math="T" /> とする。<InlineMath math="\mathrm{conv}\,S" /> は <InlineMath math="S" /> を含む凸集合なので、Proposition 1.1-2 より <InlineMath math="T \subset \mathrm{conv}\,S" /> である。逆に <InlineMath math="T" /> は <InlineMath math="S" /> を含む。さらに <InlineMath math="T" /> は凸である。2つの凸結合 <InlineMath math="\displaystyle \sum \lambda_i x_i" />、<InlineMath math="\displaystyle \sum \mu_j y_j" /> を係数 <InlineMath math="1-t" />、<InlineMath math="t" /> で結合したものは、係数 <InlineMath math="(1-t)\lambda_i" /> と <InlineMath math="t\mu_j" /> をもつ凸結合で、その和は <InlineMath math="1" /> だからである。よって <InlineMath math="\mathrm{conv}\,S \subset T" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">外側からの定義は、存在と最小性がすぐにわかります。内側からの表示は、具体的な点を作ったり、ある点が属することを示したりするのに便利です。2つの見方を使い分けてください。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">凸錐包</h2>
            <p className="leading-relaxed">係数の和が <InlineMath math="1" /> という条件を外すと、錐が得られます。</p>

            <ContentBox type="definition" title="Definition 1.2-2 (凸錐包・有限生成錐)">
                <p><InlineMath math="S" /> の有限個の点の非負係数の線形結合 <InlineMath math="\displaystyle \sum \lambda_i x_i" />（<InlineMath math="\lambda_i \ge 0" />）の全体を、<InlineMath math="S" /> の<b>凸錐包（conic hull）</b>といい、<InlineMath math="\mathrm{cone}\,S" /> と書く。空の和は <InlineMath math="0" /> とする。有限集合の凸錐包を<b>有限生成錐（finitely generated cone）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-2 (平面の有限生成錐)">
                <p><InlineMath math="\mathrm{cone}\{(1,0), (1,1)\}" /> は、<InlineMath math="0 \le x_2 \le x_1" /> で表される扇形である。<InlineMath math="\mathrm{cone}\{(1,0), (-1,0), (0,1)\}" /> は上半平面になる。</p>
            </ContentBox>

            <Figure label="Figure 1.2-2" caption={<>平面の有限生成錐。</>}>
                <Fig1_2_2 />
            </Figure>
            <p className="leading-relaxed"><InlineMath math="\mathrm{cone}\,S" /> は和と非負定数倍で閉じているので、Proposition 1.1-3 より凸錐です。<InlineMath math="S" /> を含むどの凸錐も、これらの結合をすべて含みます。したがって <InlineMath math="\mathrm{cone}\,S" /> は、<InlineMath math="S" /> を含む最小の凸錐です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">生成元を指定して錐を表す方法は、線形代数学で基底から部分空間を作る方法に似ています。違いは、係数が非負に限られることです。この制限のために、向かい合う方向は自動的には含まれません。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">極錐</h2>
            <p className="leading-relaxed">部分空間には直交補空間がありました。錐に対して同じ役割をするのが、次の集合です。</p>

            <ContentBox type="definition" title="Definition 1.2-3 (極錐)">
                <p>錐 <InlineMath math="K \subset \mathbb{R}^n" /> に対し</p>
                <BlockMath math="K^\circ = \{y \mid \langle y, x\rangle \le 0 \ (x \in K)\}" />
                <p>を <InlineMath math="K" /> の<b>極錐（polar cone）</b>という。<InlineMath math="K^* = -K^\circ" /> を双対錐（dual cone）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-3 (象限と部分空間)">
                <p><InlineMath math="(\mathbb{R}^n_+)^\circ" /> は非正象限 <InlineMath math="-\mathbb{R}^n_+" /> である。実際 <InlineMath math="y_i \le 0" /> ならば条件が成り立ち、逆に <InlineMath math="x = e_i" /> を代入すると <InlineMath math="y_i \le 0" /> を得る。また部分空間 <InlineMath math="V" /> では、<InlineMath math="x" /> と <InlineMath math="-x" /> がともに <InlineMath math="V" /> に属するので <InlineMath math="V^\circ = V^\perp" />（直交補空間）となる。</p>
            </ContentBox>

            <Figure label="Figure 1.2-3" caption={<>象限とその極錐。</>}>
                <Fig1_2_3 />
            </Figure>
            <p className="leading-relaxed">極錐は、つねに閉じた凸錐になります。</p>

            <ContentBox type="proposition" title="Proposition 1.2-1 (極錐の基本性質)">
                <p>錐 <InlineMath math="K, L" /> に対し次が成り立つ。</p>
                <p>(1) <InlineMath math="K^\circ" /> は閉凸錐である。</p>
                <p>(2) <InlineMath math="K \subset L" /> ならば <InlineMath math="L^\circ \subset K^\circ" /> である。</p>
                <p>(3) <InlineMath math="K \subset K^{\circ\circ}" /> である。</p>
                <p>(4) 集合 <InlineMath math="S" /> に対し、次が成り立つ。</p>
                <BlockMath math="(\mathrm{cone}\,S)^\circ = \{y \mid \langle y, x\rangle \le 0 \ (x \in S)\}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="K^\circ" /> は、原点を境界にもつ閉半空間 <InlineMath math="\{y \mid \langle y, x\rangle \le 0\}" />（<InlineMath math="x = 0" /> のときは全空間）の共通部分で、各集合は閉凸錐である。</p>
                <p>(2) 条件を課す点が増えると、満たす <InlineMath math="y" /> は減る。</p>
                <p>(3) <InlineMath math="x \in K" /> と <InlineMath math="y \in K^\circ" /> に対し <InlineMath math="\langle x, y\rangle \le 0" /> なので、<InlineMath math="x \in K^{\circ\circ}" /> である。</p>
                <p>(4) <InlineMath math="S \subset \mathrm{cone}\,S" /> なので左辺は右辺に含まれる。逆に右辺の <InlineMath math="y" /> は、非負係数の結合に対しても <InlineMath math="\displaystyle \langle y, \sum\lambda_i x_i\rangle \le 0" /> を満たす。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">(3) の包含がいつ等号になるかは、分離定理を使うと完全にわかります。結果は <InlineMath math="K^{\circ\circ} = \overline{K}" /> で、Theorem 2.2-3 で示します。</p>

            <ContentBox type="remark" title="双対性という考え方">
                <p>集合を「含まれる点」で表す代わりに、「満たすべき不等式」で表すことができます。凸包は点による表示、極錐は不等式による表示です。この2つを行き来する双対性は、本書の最後まで繰り返し現れる主題です。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§1.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\mathrm{conv}\,S" /> は、<InlineMath math="S" /> の点の凸結合の全体である（Theorem 1.2-1）。</li>
                    <li><InlineMath math="\mathrm{cone}\,S" /> は、<InlineMath math="S" /> を含む最小の凸錐である（Definition 1.2-2）。</li>
                    <li>極錐は閉凸錐であり、包含関係を逆転する（Proposition 1.2-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
