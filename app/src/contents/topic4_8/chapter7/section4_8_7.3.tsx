import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig7_3_1 } from '../figures/Figures';

export default function SmaleHorseshoe() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">スメールの馬蹄は、カオス的な不変集合を、完全に理解できる形で与える、基本的な例です。正方形を縦に引き延ばし、横に縮めて折り曲げる操作の繰り返しが、記号力学系と共役になります。本節では、区分線形のモデルを用いて、この対応を証明し、前節までのカオスの定義との関係を調べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">馬蹄写像</h2>

            <p className="leading-relaxed">まず、正方形を引き延ばして折り曲げる操作を、計算しやすい区分線形の写像として定めます。水平な 2 本の帯を、それぞれ縦に 3 倍、横に <InlineMath math="1/3" /> 倍して、垂直な 2 本の帯に写します。上の帯は、上下と左右を反転させて写します。これが「折り曲げ」にあたります。</p>

            <ContentBox type="definition" title="Definition 7.3-1 (馬蹄写像)">
                <p>正方形 <InlineMath math="S = [0,1]^2" /> 内の水平な帯を <InlineMath math="H_0 = [0,1]\times[0,\tfrac13]" />、<InlineMath math="H_1 = [0,1]\times[\tfrac23,1]" /> とし、垂直な帯を <InlineMath math="V_0 = [0,\tfrac13]\times[0,1]" />、<InlineMath math="V_1 = [\tfrac23,1]\times[0,1]" /> とする。<b>馬蹄写像（horseshoe map）</b> <InlineMath math="F:H_0\cup H_1\to V_0\cup V_1" /> を、次で定める。</p>
                <BlockMath math="F(x,y) = \Bigl(\frac x3,\,3y\Bigr)\quad((x,y)\in H_0)" />
                <BlockMath math="F(x,y) = \Bigl(1-\frac x3,\,3-3y\Bigr)\quad((x,y)\in H_1)" />
                <p><InlineMath math="F" /> は、<InlineMath math="H_0" /> を <InlineMath math="V_0" /> へ、<InlineMath math="H_1" /> を <InlineMath math="V_1" /> へ、それぞれ全単射に写す。<InlineMath math="H_1" /> では、180度の回転を伴う。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.3-1 (馬蹄写像の不動点)">
                <p><InlineMath math="H_0" /> 上では、<InlineMath math="(x,y) = (x/3,3y)" /> を解いて <InlineMath math="(0,0)" /> を得る。<InlineMath math="H_1" /> 上では、<InlineMath math="x = 1-x/3" /> と <InlineMath math="y = 3-3y" /> から、<InlineMath math="x = y = 3/4" /> を得る。<InlineMath math="(0,0)" /> では <InlineMath math="DF = \mathrm{diag}(1/3,3)" /> で、鞍点である。<InlineMath math="(3/4,3/4)" /> では <InlineMath math="DF = \mathrm{diag}(-1/3,-3)" /> で、これも鞍点である。</p>
            </ContentBox>

            <Figure label="Figure 7.3-1" caption={<>馬蹄写像。</>}>
                <Fig7_3_1 />
            </Figure>

            <p className="leading-relaxed"><InlineMath math="F" /> の逆写像 <InlineMath math="F^{-1}:V_0\cup V_1\to H_0\cup H_1" /> も考え、次の集合を、馬蹄の不変集合とします。</p>

            <ContentBox type="definition" title="Definition 7.3-2 (馬蹄の不変集合と両側シフト)">
                <p>すべての整数 <InlineMath math="n" /> について <InlineMath math="F^n(p)" /> が定義され、<InlineMath math="H_0\cup H_1" /> に含まれるような <InlineMath math="p\in S" /> の全体を <InlineMath math="\Lambda" /> とし、<b>馬蹄の不変集合</b>という。<InlineMath math="\Sigma = \{0,1\}^{\mathbb{Z}}" /> に、距離 <InlineMath math="d(s,t) = 2^{-k}" />（<InlineMath math="k = \min\{|n| : s_n\ne t_n\}" />）を入れ、<InlineMath math="\sigma(s)_n = s_{n+1}" /> で定まる同相写像 <InlineMath math="\sigma:\Sigma\to\Sigma" /> を<b>両側シフト（two-sided shift）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.3-2 (両側シフトの周期点)">
                <p><InlineMath math="\sigma^n(s) = s" /> は <InlineMath math="s_{i+n} = s_i" />（<InlineMath math="i\in\mathbb{Z}" />）と同値で、<InlineMath math="s_0,\ldots,s_{n-1}" /> で決まるので、<InlineMath math="\sigma^n" /> の不動点はちょうど <InlineMath math="2^n" /> 個ある。たとえば <InlineMath math="n = 2" /> では、<InlineMath math="(\ldots0000\ldots)" />、<InlineMath math="(\ldots1111\ldots)" />、<InlineMath math="(\ldots0101\ldots)" />、<InlineMath math="(\ldots1010\ldots)" /> の4個で、後の2つは、最小周期が2の周期点である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">馬蹄上の記号力学</h2>
            <p className="leading-relaxed">点 <InlineMath math="p\in\Lambda" /> に対し、<InlineMath math="F^n(p)\in H_{s_n}" /> となる列 <InlineMath math="\phi(p) = (s_n)_{n\in\mathbb{Z}}" /> を、<InlineMath math="p" /> の<b>行き先（itinerary）</b>とよびます。</p>

            <ContentBox type="theorem" title="Theorem 7.3-1 (馬蹄と記号力学系の共役)">
                <p>行き先の対応 <InlineMath math="\phi:\Lambda\to\Sigma" /> は同相写像で、次を満たす。</p>
                <BlockMath math="\phi\circ F = \sigma\circ\phi" />
                <p>特に、<InlineMath math="\Lambda" /> はコンパクトな <InlineMath math="F" /> 不変集合で、<InlineMath math="F|_\Lambda" /> は <InlineMath math="\sigma" /> と位相共役である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="s\in\Sigma" /> を固定する。まず、<InlineMath math="n\ge0" /> について、<InlineMath math="F^k(p)\in H_{s_k}" />（<InlineMath math="0\le k\le n" />）を満たす点の集合 <InlineMath math="A_n" /> を調べる。<InlineMath math="F" /> は <InlineMath math="H_{s_0}" /> 上で、<InlineMath math="y" /> 方向に3倍の拡大（符号は反転することがある）で、像 <InlineMath math="V_{s_0}" /> は全高さを占める。したがって、<InlineMath math="F(p)\in H_{s_1}" /> は <InlineMath math="F(p)" /> の <InlineMath math="y" /> 座標が、長さ <InlineMath math="1/3" /> の区間に入ることと同値で、<InlineMath math="p" /> の <InlineMath math="y" /> 座標が、長さ <InlineMath math="1/9" /> の区間に入ることと同値である。帰納的に、<InlineMath math="A_n = [0,1]\times J_n" />（<InlineMath math="J_n" /> は長さ <InlineMath math="3^{-(n+1)}" /> の閉区間）で、<InlineMath math="J_n" /> は減少列である。よって、<InlineMath math="\displaystyle \bigcap_nA_n = [0,1]\times\{y_s\}" /> となる。</p>
                <p>同様に、<InlineMath math="F^{-1}" /> は <InlineMath math="x" /> 方向に3倍拡大するので、<InlineMath math="F^{-k}(p)\in H_{s_{-k}}" />（<InlineMath math="1\le k\le n" />）を満たす点の集合は、幅 <InlineMath math="3^{-n}" /> の垂直な帯 <InlineMath math="B_n" /> で、減少列をなし、<InlineMath math="\displaystyle \bigcap_nB_n = \{x_s\}\times[0,1]" /> である。</p>
                <p>したがって、行き先が <InlineMath math="s" /> である点は、<InlineMath math="\Psi(s) = (x_s,y_s)" /> ただ1つである。これは、<InlineMath math="\phi" /> が全単射で、逆写像が <InlineMath math="\Psi" /> であることを意味する。<InlineMath math="s,t" /> が第 <InlineMath math="-n" /> 成分から第 <InlineMath math="n" /> 成分まで一致すれば、<InlineMath math="\Psi(s),\Psi(t)" /> は、幅 <InlineMath math="3^{-n}" />、高さ <InlineMath math="3^{-(n+1)}" /> の長方形に入るので、<InlineMath math="\Psi" /> は連続である。<InlineMath math="\Sigma" /> はコンパクトなので（Proposition 2.4-1 (1) と同様）、<InlineMath math="\Psi" /> は <InlineMath math="\Sigma" /> から <InlineMath math="\Lambda = \Psi(\Sigma)" /> への同相写像で、<InlineMath math="\Lambda" /> はコンパクトである。最後に、<InlineMath math="F(p)" /> の行き先が <InlineMath math="\phi(p)" /> を1つずらした列であることは、定義から明らかである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">これにより、馬蹄の不変集合上の力学は、記号力学の言葉に翻訳されます。</p>

            <ContentBox type="corollary" title="Corollary 7.3-1 (馬蹄上のカオス)">
                <p><InlineMath math="F|_\Lambda" /> は、デバニーの意味でカオス的である。<InlineMath math="F^n" /> の周期点は <InlineMath math="2^n" /> 個で、不変集合 <InlineMath math="\Lambda" /> は非可算である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 7.3-1 により、<InlineMath math="\sigma" /> について調べればよい。周期点の稠密性：<InlineMath math="s\in\Sigma" /> と <InlineMath math="n" /> に対し、<InlineMath math="s_{-n},\ldots,s_n" /> を周期として繰り返した列は、周期点で、<InlineMath math="s" /> と距離 <InlineMath math="2^{-n}" /> 以下である。推移性：<InlineMath math="U,V" /> を空でない開集合とする。それぞれ、第 <InlineMath math="-n" /> 成分から第 <InlineMath math="n" /> 成分までを指定した筒集合 <InlineMath math="[u],[v]" /> を含むとしてよい。第 <InlineMath math="-n" /> から <InlineMath math="n" /> 成分が <InlineMath math="u" /> で、第 <InlineMath math="m-n" /> から <InlineMath math="m+n" /> 成分が <InlineMath math="v" />（<InlineMath math="m = 2n+2" />）となる列 <InlineMath math="s" /> をとれば、<InlineMath math="s\in U" /> で、<InlineMath math="\sigma^m(s)\in V" /> となる。鋭敏性は、<InlineMath math="\Lambda" /> が無限集合なので、Theorem 7.1-1 から従う。周期 <InlineMath math="n" /> の点の個数は、Example 7.3-2 から <InlineMath math="2^n" /> で、<InlineMath math="\Sigma" /> は非可算（0-1列の全体）である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">馬蹄の安定性</h2>
            <p className="leading-relaxed">馬蹄が、区分線形のモデルに限らず、一般の写像で見られる理由は、構造が摂動に対して安定だからです。</p>

            <ContentBox type="theorem" title="Theorem 7.3-2 (馬蹄の構造安定性)">
                <p><InlineMath math="F" /> を、Definition 7.3-1 の馬蹄写像を、<InlineMath math="C^1" /> 級に拡張した写像とする。<InlineMath math="C^1" /> 位相で <InlineMath math="F" /> に十分近い写像 <InlineMath math="G" /> は、<InlineMath math="H_0\cup H_1" /> 上の不変集合 <InlineMath math="\Lambda_G" /> をもち、<InlineMath math="G|_{\Lambda_G}" /> は <InlineMath math="F|_\Lambda" /> と位相共役である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof (概略)">
                <p><InlineMath math="F" /> は、<InlineMath math="\Lambda" /> 上で双曲型（水平方向に縮み、垂直方向に伸びる）で、錐場 <InlineMath math="\{|v_y|\ge|v_x|\}" /> が <InlineMath math="DF" /> で不変で、錐の中で <InlineMath math="DF" /> が伸びる。この性質は、<InlineMath math="C^1" /> 級の摂動 <InlineMath math="G" /> でも成り立つ。したがって、Theorem 7.3-1 の証明と同様に、<InlineMath math="G" /> に沿う水平な曲線の列と、垂直な曲線の列が、入れ子状に減少し、行き先 <InlineMath math="s" /> ごとに、ただ1つの点が決まる。これが、<InlineMath math="\Lambda_G" /> から <InlineMath math="\Sigma" /> への共役を与える。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">馬蹄は、前節までのカオスの兆候と結び付きます。</p>

            <ContentBox type="remark" title="馬蹄の位置づけ">
                <p>馬蹄上の力学は、位相的エントロピーが <InlineMath math="\log2" />（長さ <InlineMath math="n" /> の語の個数 <InlineMath math="2^n" /> の増大率、Definition 2.4-2 と同様）で、<InlineMath math="\Lambda" /> のすべての点で、リャプノフ指数が水平方向に <InlineMath math="-\log3" />、垂直方向に <InlineMath math="\log3" /> です。馬蹄は、安定性の観点では、<InlineMath math="\Lambda" /> が鞍点型の不変集合（引きつけも反発もしない）である点が重要で、馬蹄自体は、アトラクターではありません。軌道が、馬蹄の近くを、長い間さまよった後、離れていく現象を、カオス的な過渡現象とよびます。横断的ホモクリニック点があれば、そのまわりに馬蹄が現れること（Theorem 6.4-2）から、強制振り子などの系に、カオスが生じることが説明されます。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§7.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>馬蹄写像は、正方形を縦に伸ばし、横に縮め、折り曲げる写像で、全軌道がとどまる集合 <InlineMath math="\Lambda" /> をもつ（Definition 7.3-1、Definition 7.3-2）。</li>
                    <li><InlineMath math="F|_\Lambda" /> は、両側の記号力学系と共役で、周期点の稠密性、推移性、鋭敏性をもつ（Theorem 7.3-1、Corollary 7.3-1）。</li>
                    <li>この構造は、<InlineMath math="C^1" /> 級の摂動に対して安定である（Theorem 7.3-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
