import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig1_5_1 } from '../figures/Figures';

export default function PartitionsOfUnity() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">局所的に作った関数や形式を、全体で定義されたものに貼り合わせたいことがあります。そのための道具が、滑らかな1の分割です。実解析的な関数では不可能な、「一部で <InlineMath math="1" />、遠くで <InlineMath math="0" />」という関数が <InlineMath math="C^\infty" /> 級では作れることが鍵になります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">チャートの上では自由に関数を作れますが、チャートの外ではどう定めるかが問題です。端でなめらかに <InlineMath math="0" /> に落ちる関数を掛ければ、外側は <InlineMath math="0" /> として全体に延長できます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">隆起関数</h2>

            <ContentBox type="lemma" title="Lemma 1.5-1 (平坦な関数)">
                <p><InlineMath math="h(t) = e^{-1/t}" />（<InlineMath math="t > 0" />）、<InlineMath math="h(t) = 0" />（<InlineMath math="t \le 0" />）は <InlineMath math="\mathbb{R}" /> 上で <InlineMath math="C^\infty" /> 級である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="t > 0" /> での <InlineMath math="k" /> 次導関数は、帰納法により多項式 <InlineMath math="P_k" /> を用いて <InlineMath math="P_k(1/t)e^{-1/t}" /> と書ける。<InlineMath math="s = 1/t \to \infty" /> で <InlineMath math="P(s)e^{-s} \to 0" /> なので、<InlineMath math="h^{(k)}(t) \to 0" />（<InlineMath math="t \to +0" />）である。また <InlineMath math="h^{(k)}(t)/t = sP_k(s)e^{-s} \to 0" /> より、<InlineMath math="0" /> での右微分係数も <InlineMath math="0" /> である。左側は恒等的に <InlineMath math="0" /> なので、<InlineMath math="h" /> はすべての階数で微分できる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この関数を組み合わせると、望みの形の関数が作れます。</p>

            <ContentBox type="lemma" title="Lemma 1.5-2 (隆起関数)">
                <p><InlineMath math="\mathbb{R}^n" /> 上の滑らかな関数 <InlineMath math="\rho" /> で、<InlineMath math="0 \le \rho \le 1" />、<InlineMath math="|x| \le 1" /> で <InlineMath math="\rho = 1" />、<InlineMath math="|x| \ge 2" /> で <InlineMath math="\rho = 0" /> となるものがある。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>次のように定める。</p>
                <BlockMath math="\rho(x) = \frac{h(4 - |x|^2)}{h(4 - |x|^2) + h(|x|^2 - 1)}" />
                <p><InlineMath math="4 - |x|^2" /> と <InlineMath math="|x|^2 - 1" /> の少なくとも一方は正なので、分母は正である。<InlineMath math="|x| \le 1" /> では <InlineMath math="h(|x|^2-1) = 0" />、<InlineMath math="|x| \ge 2" /> では分子が <InlineMath math="0" /> になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">連結な領域の上の解析関数は、ある開集合で <InlineMath math="0" /> なら全体で <InlineMath math="0" /> になってしまいます。滑らかな関数にはそのような制約がありません。この柔軟さが、微分幾何の多くの構成を可能にしています。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">パラコンパクト性と1の分割</h2>
            <p className="leading-relaxed">位相空間論の基本事項として、局所コンパクトで第二可算なハウスドルフ空間はパラコンパクトで、連続な1の分割をもちます。多様体では、これを滑らかな関数で実現します。そのために、座標球からなる細分を作ります。以下、<InlineMath math="B(r)" /> は <InlineMath math="\mathbb{R}^n" /> の原点中心、半径 <InlineMath math="r" /> の開球です。</p>

            <ContentBox type="lemma" title="Lemma 1.5-3 (座標球による細分)">
                <p>滑らかな多様体 <InlineMath math="M" /> の任意の開被覆 <InlineMath math="\mathcal{O}" /> に対し、可算個のチャート <InlineMath math="(V_k, \varphi_k)" /> で次を満たすものがある。</p>
                <p>(1) 各 <InlineMath math="V_k" /> は <InlineMath math="\mathcal{O}" /> のある元に含まれ、<InlineMath math="\varphi_k(V_k) = B(3)" /> である。</p>
                <p>(2) <InlineMath math="\{V_k\}" /> は局所有限である。</p>
                <p>(3) <InlineMath math="W_k = \varphi_k^{-1}(B(1))" /> の全体が <InlineMath math="M" /> を覆う。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>第二可算かつ局所コンパクトなので、閉包がコンパクトな開集合の可算被覆 <InlineMath math="G_1, G_2, \ldots" /> がある。コンパクト集合の列を次のように作る。<InlineMath math="K_1 = \overline{G_1}" /> とし、<InlineMath math="K_j" /> を覆う有限個の <InlineMath math="G_i" /> に <InlineMath math="G_{j+1}" /> を加えた和の閉包を <InlineMath math="K_{j+1}" /> とする。このとき <InlineMath math="K_j \subset \mathrm{int}\,K_{j+1}" /> で、<InlineMath math="\displaystyle \bigcup K_j = M" /> である。<InlineMath math="K_0 = K_{-1} = \emptyset" /> とする。コンパクト集合 <InlineMath math="K_{j} \setminus \mathrm{int}\,K_{j-1}" /> の各点 <InlineMath math="p" /> に、<InlineMath math="\mathcal{O}" /> の元と開集合 <InlineMath math="\mathrm{int}\,K_{j+1} \setminus K_{j-2}" /> の両方に含まれ、<InlineMath math="p" /> を中心とする <InlineMath math="\varphi(V) = B(3)" /> のチャートをとる。対応する <InlineMath math="W" /> の有限個で覆えるので、<InlineMath math="j" /> 全体で可算個を得る。番号 <InlineMath math="j" /> のチャートは <InlineMath math="K_{j+1} \setminus K_{j-2}" /> に含まれるから、各点の近傍と交わるのは有限個である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この細分を使って、全体を <InlineMath math="1" /> に分ける関数の族を作ります。</p>

            <ContentBox type="definition" title="Definition 1.5-1 (滑らかな1の分割)">
                <p>開被覆 <InlineMath math="\{O_\alpha\}" /> に対し、滑らかな関数の族 <InlineMath math="\{\psi_\alpha\}" /> が次を満たすとき、<InlineMath math="\{O_\alpha\}" /> に従属する<b>1の分割（partition of unity）</b>という。</p>
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="0 \le \psi_\alpha \le 1" /> で、台 <InlineMath math="\mathrm{supp}\,\psi_\alpha" /> は <InlineMath math="O_\alpha" /> に含まれる。</li>
                    <li>台の族は局所有限である。</li>
                    <li>すべての点で次が成り立つ。</li>
                </ul>
                <BlockMath math="\sum_\alpha\psi_\alpha = 1" />
            </ContentBox>

            <ContentBox type="example" title="Example 1.5-1 (直線の2枚の被覆)">
                <p><InlineMath math="\mathbb{R} = (-\infty, 1) \cup (-1, \infty)" /> とする。<InlineMath math="h" /> を Lemma 1.5-1 の関数とし</p>
                <BlockMath math="\psi(x) = \frac{h(1/2 - x)}{h(1/2 - x) + h(x + 1/2)}" />
                <p>とすると、<InlineMath math="\psi" /> と <InlineMath math="1 - \psi" /> は、この被覆に従属する1の分割である。</p>
            </ContentBox>

            <Figure label="Figure 1.5-1" caption={<>直線の 2 枚の被覆と 1 の分割。</>}>
                <Fig1_5_1 />
            </Figure>
            <p className="leading-relaxed">一般の開被覆についても、同じことができます。</p>

            <ContentBox type="theorem" title="Theorem 1.5-1 (1の分割の存在定理)">
                <p>滑らかな多様体の任意の開被覆 <InlineMath math="\{O_\alpha\}" /> に対し、それに従属する滑らかな1の分割が存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Lemma 1.5-3 のチャートと Lemma 1.5-2 の <InlineMath math="\rho" /> を使う。<InlineMath math="V_k" /> 上で <InlineMath math="\rho \circ \varphi_k" />、外で <InlineMath math="0" /> とした関数 <InlineMath math="\rho_k" /> は滑らかである。局所有限性より <InlineMath math="\displaystyle \sigma = \sum_k\rho_k" /> は滑らかで、<InlineMath math="W_k" /> が覆うので <InlineMath math="\sigma > 0" /> である。各 <InlineMath math="k" /> に <InlineMath math="V_k \subset O_{a(k)}" /> となる添字 <InlineMath math="a(k)" /> を選び</p>
                <BlockMath math="\psi_\alpha = \frac{1}{\sigma}\sum_{a(k) = \alpha}\rho_k" />
                <p>とする。台は局所有限な閉集合の和なので閉で、<InlineMath math="O_\alpha" /> に含まれる。和は <InlineMath math="\sigma/\sigma = 1" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">1の分割は、足して <InlineMath math="1" /> になる重みの族です。各チャートの上で定義した対象を、この重みで平均すれば、全体で定義された対象が得られます。重みが非負で和が <InlineMath math="1" /> なので、正の値をとるという性質などは、平均しても保たれます。</p>

            <p className="leading-relaxed">典型的な使い方は、局所的に定義された対象を全体に広げることです。</p>

            <ContentBox type="corollary" title="Corollary 1.5-1 (切断関数)">
                <p><InlineMath math="A" /> を閉集合、<InlineMath math="O \supset A" /> を開集合とする。滑らかな <InlineMath math="f : M \to [0,1]" /> で、<InlineMath math="A" /> 上で <InlineMath math="f = 1" />、<InlineMath math="\mathrm{supp}\,f \subset O" /> となるものがある。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>開被覆 <InlineMath math="\{O, M \setminus A\}" /> に従属する1の分割の、<InlineMath math="O" /> に対応する関数を <InlineMath math="f" /> とする。もう一方は <InlineMath math="A" /> 上で <InlineMath math="0" /> なので、<InlineMath math="A" /> 上で <InlineMath math="f = 1" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="大域的な構成の道具">
                <p>1の分割は、局所的な構成を足し合わせて全体の構成を得る方法です。第7章の微分形式の積分や体積形式の存在がその例です。複素解析的な多様体には1の分割がないため、貼り合わせの障害を測るコホモロジーの理論が必要になります。</p>
            </ContentBox>
            <p className="leading-relaxed">本章で、多様体の定義と基本的な道具がそろいました。次章では、多様体の間の写像と、各点での1次近似を与える接空間を定義します。</p>

            <ContentBox type="note" title="§1.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="C^\infty" /> 級では、一部で <InlineMath math="1" />、遠くで <InlineMath math="0" /> の隆起関数が作れる（Lemma 1.5-2）。</li>
                    <li>第二可算性から、座標球による局所有限な細分が得られる（Lemma 1.5-3）。</li>
                    <li>任意の開被覆に従属する滑らかな1の分割が存在する（Theorem 1.5-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
