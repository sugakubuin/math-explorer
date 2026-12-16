import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig2_3_3 } from '../figures/Figures';

export default function CircleMapsAndRotationNumber() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">円周の同相写像は、区間の写像と違って、軌道が周期的に戻るか、円周全体を一様に動き回るかのどちらかであるという、はっきりした二分性をもちます。この二分性を測る量が回転数で、ポアンカレによって導入されました。本節では、円周の同相写像を実数直線へのリフトで調べ、回転数の存在と、その有理性の意味を証明します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">円周写像とリフト</h2>
            <p className="leading-relaxed">円周 <InlineMath math="S^1 = \mathbb{R}/\mathbb{Z}" /> の写像を調べるには、被覆写像 <InlineMath math="\pi : \mathbb{R}\to S^1" /> を通して、実数直線上の写像に持ち上げるのが便利です。</p>

            <ContentBox type="definition" title="Definition 2.3-1 (リフト)">
                <p>連続写像 <InlineMath math="f : S^1\to S^1" /> に対し、連続写像 <InlineMath math="F : \mathbb{R}\to\mathbb{R}" /> が次を満たすとき、<InlineMath math="F" /> を <InlineMath math="f" /> の<b>リフト（lift）</b>という。</p>
                <BlockMath math="\pi\circ F = f\circ\pi" />
                <p>同相写像 <InlineMath math="f" /> が<b>向きを保つ</b>とは、リフトが狭義単調増加であることをいう。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.3-1 (回転のリフト)">
                <p>回転 <InlineMath math="R_\alpha(x) = x+\alpha \bmod 1" /> のリフトは <InlineMath math="F(x) = x+\alpha" /> で、これは狭義単調増加である。また、<InlineMath math="F(x) = x+\alpha+\varepsilon\sin(2\pi x)/(2\pi)" />（<InlineMath math="0<\varepsilon<1" />）は、<InlineMath math="F'(x) = 1+\varepsilon\cos(2\pi x)>0" /> より狭義単調増加で、<InlineMath math="F(x+1) = F(x)+1" /> を満たす。これは円周の向きを保つ同相写像 <InlineMath math="f = \pi\circ F\circ\pi^{-1}" /> のリフトである。</p>
            </ContentBox>
            <p className="leading-relaxed">リフトの存在と、その形を決めます。</p>

            <ContentBox type="proposition" title="Proposition 2.3-1 (リフトの存在と一意性)">
                <p>向きを保つ同相写像 <InlineMath math="f : S^1\to S^1" /> は、リフト <InlineMath math="F" /> をもつ。<InlineMath math="F" /> はすべて、次を満たす。</p>
                <BlockMath math="F(x+1) = F(x)+1" />
                <p>また、リフトは整数の差を除いて一意的である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f\circ\pi : \mathbb{R}\to S^1" /> は連続で、<InlineMath math="\mathbb{R}" /> は単連結である。位相幾何学の持ち上げ定理（3-13 位相幾何学 の Theorem 6.3-1）より、<InlineMath math="\pi\circ F = f\circ\pi" /> となる連続写像 <InlineMath math="F" /> が存在する。</p>
                <p><InlineMath math="\pi(F(x+1)) = f(\pi(x+1)) = f(\pi(x)) = \pi(F(x))" /> より、<InlineMath math="F(x+1)-F(x)" /> は整数値の連続関数で、定数 <InlineMath math="d" /> である。向きを保つ仮定から <InlineMath math="d\ge1" /> である。もし <InlineMath math="d\ge2" /> なら、<InlineMath math="F([0,1))" /> は長さ <InlineMath math="d\ge2" /> の区間で、<InlineMath math="\pi" /> が単射でなくなるので、<InlineMath math="f" /> の単射性に反する。よって <InlineMath math="d = 1" /> である。2つのリフト <InlineMath math="F,F'" /> の差 <InlineMath math="F-F'" /> は整数値の連続関数なので、定数である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">回転数の存在</h2>
            <p className="leading-relaxed">リフトを何回も合成したとき、1回あたり平均していくら進むか、という量が回転数です。</p>

            <ContentBox type="definition" title="Definition 2.3-2 (回転数)">
                <p>向きを保つ同相写像 <InlineMath math="f" /> のリフト <InlineMath math="F" /> に対し、次の極限が存在するとき、これを <InlineMath math="F" /> の<b>回転数（rotation number）</b>といい <InlineMath math="\rho(F)" /> と書く。</p>
                <BlockMath math="\rho(F) = \lim_{n\to\infty}\frac{F^n(x)-x}{n}" />
                <p><InlineMath math="f" /> の回転数 <InlineMath math="\rho(f)\in\mathbb{R}/\mathbb{Z}" /> は、<InlineMath math="\rho(F)" /> の <InlineMath math="1" /> を法とした値である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.3-2 (回転の回転数)">
                <p>回転 <InlineMath math="R_\alpha" /> のリフト <InlineMath math="F(x) = x+\alpha" /> では <InlineMath math="F^n(x)-x = n\alpha" /> なので、<InlineMath math="\rho(F) = \alpha" /> である。リフトを <InlineMath math="F+1" /> に取り替えると回転数は <InlineMath math="\alpha+1" /> になるが、法 <InlineMath math="1" /> では同じである。</p>
            </ContentBox>
            <p className="leading-relaxed">この極限が、必ず存在し、出発点によらないことを証明します。</p>

            <ContentBox type="theorem" title="Theorem 2.3-1 (回転数の存在)">
                <p><InlineMath math="F" /> が向きを保つ同相写像のリフトであるとき、極限 <InlineMath math="\rho(F)" /> は存在し、<InlineMath math="x" /> によらない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="g_n(x) = F^n(x)-x" /> とおく。<InlineMath math="F^n(x+1) = F^n(x)+1" /> より <InlineMath math="g_n" /> は周期 <InlineMath math="1" /> の連続関数で、<InlineMath math="m_n = \min g_n" />、<InlineMath math="M_n = \max g_n" /> が存在する。</p>
                <p>まず <InlineMath math="M_n-m_n<1" /> を示す。<InlineMath math="y<x<y+1" /> のとき、<InlineMath math="F^n" /> が狭義単調増加で <InlineMath math="F^n(y+1) = F^n(y)+1" /> なので、<InlineMath math="0<F^n(x)-F^n(y)<1" /> である。したがって <InlineMath math="g_n(x)-g_n(y) = (F^n(x)-F^n(y))-(x-y)" /> は、2つの <InlineMath math="(0,1)" /> の数の差で、<InlineMath math="(-1,1)" /> に入る。周期性により、すべての <InlineMath math="x,y" /> で同じ評価が成り立つので、<InlineMath math="M_n-m_n<1" /> である。</p>
                <p>次に、<InlineMath math="g_{n+k}(x) = g_k(F^n(x)) + g_n(x)" /> より、<InlineMath math="m_{n+k}\ge m_n+m_k" /> かつ <InlineMath math="M_{n+k}\le M_n+M_k" /> である。劣加法的（れつかほうてき）数列に関するフェケテの補題から、<InlineMath math="M_n/n" /> は <InlineMath math="\displaystyle \inf_nM_n/n" /> に、<InlineMath math="m_n/n" /> は <InlineMath math="\displaystyle \sup_nm_n/n" /> に収束する。<InlineMath math="0\le(M_n-m_n)/n<1/n" /> より、両者の極限は一致する。これを <InlineMath math="\rho" /> とすると、<InlineMath math="m_n\le g_n(x)\le M_n" /> より <InlineMath math="g_n(x)/n\to\rho" /> で、<InlineMath math="x" /> によらない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">回転数が有理数かどうかは、周期点の有無で決まります。</p>

            <ContentBox type="theorem" title="Theorem 2.3-2 (有理回転数と周期点)">
                <p>向きを保つ同相写像 <InlineMath math="f : S^1\to S^1" /> について、次は同値である。</p>
                <p>(1) <InlineMath math="\rho(F) = p/q" />（<InlineMath math="p,q" /> は整数、<InlineMath math="q\ge1" />）。</p>
                <p>(2) <InlineMath math="F^q(x) = x+p" /> を満たす <InlineMath math="x\in\mathbb{R}" /> が存在する。</p>
                <p>特に、<InlineMath math="\rho(f)" /> が有理数であることと、<InlineMath math="f" /> が周期点をもつことは同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(2)から(1)の証明: <InlineMath math="F^q(x) = x+p" /> ならば、<InlineMath math="F^{qn}(x) = x+np" /> で、<InlineMath math="\rho(F) = \lim F^{qn}(x)/(qn) = p/q" /> である。</p>
                <p>(1)から(2)の証明: <InlineMath math="h(x) = F^q(x)-x-p" /> は周期 <InlineMath math="1" /> の連続関数である。もしすべての <InlineMath math="x" /> で <InlineMath math="h>0" /> なら、コンパクト性から <InlineMath math="h\ge\varepsilon>0" /> である。すると <InlineMath math="F^{qn}(x)\ge x+n(p+\varepsilon)" /> となり、<InlineMath math="\rho(F)\ge(p+\varepsilon)/q>p/q" /> で矛盾する。<InlineMath math="h<0" /> の場合も同様である。よって <InlineMath math="h" /> は零点をもつ。</p>
                <p>最後の主張は、(2) が <InlineMath math="f^q(\pi(x)) = \pi(x)" /> と同値であることによる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">回転数は、パラメータに対して、階段状の変化を示します。</p>

            <ContentBox type="example" title="Example 2.3-3 (回転数の階段)">
                <p><InlineMath math="F_\alpha(x) = x+\alpha+\dfrac{1}{4\pi}\sin(2\pi x)" /> を考える。固定点（<InlineMath math="F_\alpha(x) = x" />）は、<InlineMath math="\alpha = -\sin(2\pi x)/(4\pi)" /> の解で、これが存在する条件は <InlineMath math="|\alpha|\le1/(4\pi)" /> である。したがってこの範囲では Theorem 2.3-2 により <InlineMath math="\rho(F_\alpha) = 0" /> であり、回転数は <InlineMath math="\alpha" /> の区間 <InlineMath math="[-1/(4\pi),1/(4\pi)]" /> で定数 <InlineMath math="0" /> をとる。他の有理数 <InlineMath math="p/q" /> に対しても、回転数が <InlineMath math="p/q" /> となるパラメータの領域が現れる。パラメータが2つのときに、この領域がつくる舌状の図形は、アーノルドの舌とよばれる。</p>
            </ContentBox>

            <Figure label="Figure 2.3-1" caption={<>回転数の階段。</>}>
                <Fig2_3_3 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">無理回転数と回転との共役</h2>
            <p className="leading-relaxed">回転数が無理数のとき、写像は、回転とどこまで同じといえるかを述べます。</p>

            <ContentBox type="theorem" title="Theorem 2.3-3 (ポアンカレ＝ドンジョワの定理)">
                <p><InlineMath math="f : S^1\to S^1" /> を、向きを保つ <InlineMath math="C^2" /> 級の微分同相写像で、回転数 <InlineMath math="\rho(f)" /> が無理数であるとする。このとき <InlineMath math="f" /> は、回転 <InlineMath math="R_{\rho(f)}" /> と位相共役である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof (概略)">
                <p>まず、回転数が無理数の任意の同相写像 <InlineMath math="f" /> は、軌道の並び方を保つ全射 <InlineMath math="h : S^1\to S^1" />（向きを保つ連続写像）で <InlineMath math="h\circ f = R_{\rho}\circ h" /> をみたすものによって、回転に半共役になる（ポアンカレ）。<InlineMath math="h" /> が単射でなければ、<InlineMath math="h" /> が一点に潰す開区間 <InlineMath math="J" /> が存在し、この区間の像 <InlineMath math="f^n(J)" /> は、互いに交わらない（さまよう区間）。<InlineMath math="C^2" /> 級（実際は導関数が有界変動で十分）であれば、<InlineMath math="\log f'" /> の全変動が有限なので、<InlineMath math="f^{q_k}" /> の歪みを一様に評価して、さまよう区間 <InlineMath math="J" /> の像 <InlineMath math="f^{n}(J)" /> は互いに交わらないので長さの和は有限だが、歪みの評価から <InlineMath math="f^{q_k}(J)" /> の長さが <InlineMath math="J" /> の長さの定数倍以上であることが導かれ、矛盾する（ドンジョワ）。よって <InlineMath math="h" /> は単射で、同相写像となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed"><InlineMath math="C^2" /> という仮定は、本質的な条件です。</p>

            <ContentBox type="remark" title="ドンジョワの反例と滑らかさ">
                <p>微分可能性が <InlineMath math="C^1" /> 級だけでは、定理は成り立ちません。ドンジョワは、<InlineMath math="C^1" /> 級の微分同相写像で、回転数が無理数でありながら、さまよう区間をもち、回転と共役でないものを構成しました。このとき、軌道の <InlineMath math="\omega" /> 極限集合は、円周全体ではなく、カントール集合になります。一方、<InlineMath math="C^2" /> 級の場合の定理は、円周の写像の「回転数が無理数なら、写像の分類は回転と同じ」という強い結論を与えており、力学系の分類が、滑らかさの仮定に敏感に依存することを示す例になっています。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§2.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>円周の向きを保つ同相写像は、<InlineMath math="F(x+1) = F(x)+1" /> を満たすリフトをもつ（Proposition 2.3-1）。</li>
                    <li>回転数は存在して軌道の出発点によらず、有理であることと周期点をもつことが同値である（Theorem 2.3-1、Theorem 2.3-2）。</li>
                    <li>回転数が無理数の <InlineMath math="C^2" /> 級微分同相写像は、回転に共役である（Theorem 2.3-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
