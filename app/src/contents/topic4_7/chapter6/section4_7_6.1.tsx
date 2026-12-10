import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function SecondFundamentalForm() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">リーマン多様体の中の部分多様体は、周囲から計量を受け継ぎます。部分多様体の中で測地線として進んでも、周囲の空間から見ると、曲がって進んでいます。この曲がり具合が第二基本形式です。曲面論で扱ったガウス曲率と平均曲率を、高次元と一般の周囲の空間に拡張する出発点です。本節では、誘導計量、第二基本形式、形状作用素、法接続を定義します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">誘導計量と第二基本形式</h2>
            <p className="leading-relaxed"><InlineMath math="(\bar M,\bar g)" /> をリーマン多様体、<InlineMath math="M \subset \bar M" /> をはめ込まれた部分多様体とし、<InlineMath math="M" /> に誘導計量 <InlineMath math="g = \bar g|_M" /> を入れます（Definition 1.3-1）。<InlineMath math="\bar M" /> のレビ＝チビタ接続を <InlineMath math="\bar\nabla" />、<InlineMath math="M" /> のものを <InlineMath math="\nabla" /> と書きます。各点 <InlineMath math="p \in M" /> で <InlineMath math="T_p\bar M = T_pM \oplus N_pM" />（<InlineMath math="N_pM" /> は法空間）と直交分解して、成分を <InlineMath math="(\cdot)^T,(\cdot)^\perp" /> と書きます。<InlineMath math="M" /> の接ベクトル場 <InlineMath math="X,Y" /> は、局所的に <InlineMath math="\bar M" /> の接ベクトル場に延長でき、<InlineMath math="\bar\nabla_XY" /> は、延長によらず <InlineMath math="M" /> の各点で定まります。</p>

            <ContentBox type="definition" title="Definition 6.1-1 (第二基本形式)">
                <p>接ベクトル場 <InlineMath math="X,Y" /> に対し、<InlineMath math="\bar\nabla_XY" /> の法成分を <InlineMath math="\mathrm{II}(X,Y)" /> と書き、<InlineMath math="M" /> の<b>第二基本形式（second fundamental form）</b>という。</p>
                <BlockMath math="\bar\nabla_XY = \nabla_XY + \mathrm{II}(X,Y)" />
                <p>この分解を<b>ガウスの公式（Gauss formula）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.1-1 (ユークリッド空間内の単位球面)">
                <p><InlineMath math="S^n \subset \mathbb{R}^{n+1}" /> で、位置ベクトル <InlineMath math="p" /> が単位法ベクトルである。<InlineMath math="\bar\nabla_XY = D_XY" />（成分ごとの微分）で、<InlineMath math="g(Y,p) = 0" /> を <InlineMath math="X" /> 方向に微分すると <InlineMath math="g(D_XY,p) = -g(Y,D_Xp) = -g(X,Y)" /> である。よって次を得る。</p>
                <BlockMath math="\mathrm{II}(X,Y) = -g(X,Y)\,p" />
            </ContentBox>
            <p className="leading-relaxed">第二基本形式が、テンソルであること、誘導接続がレビ＝チビタ接続であることを示します。</p>

            <ContentBox type="proposition" title="Proposition 6.1-1 (誘導接続と第二基本形式の性質)">
                <p>(1) <InlineMath math="\nabla_XY = (\bar\nabla_XY)^T" /> は、誘導計量 <InlineMath math="g" /> のレビ＝チビタ接続である。</p>
                <p>(2) <InlineMath math="\mathrm{II}" /> は、<InlineMath math="N M" /> に値をとる、対称な <InlineMath math="C^\infty(M)" /> 双線形写像（対称な <InlineMath math="(0,2)" /> 型テンソルで、法ベクトル値）である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 接成分をとる操作は、アフィン接続の公理を保つ。ねじれは <InlineMath math="(\bar\nabla_XY - \bar\nabla_YX)^T = [X,Y]^T = [X,Y]" /> から消える。計量的の条件は、<InlineMath math="X\,g(Y,Z) = \bar g(\bar\nabla_XY,Z) + \bar g(Y,\bar\nabla_XZ)" /> で、<InlineMath math="Z" /> が接ベクトルなので、法成分は内積に寄与せず、<InlineMath math="g(\nabla_XY,Z) + g(Y,\nabla_XZ)" /> に等しい。レビ＝チビタ接続の一意性（Theorem 2.2-1）による。</p>
                <p>(2) <InlineMath math="X" /> について関数係数で線形なのは、<InlineMath math="\bar\nabla" /> の性質である。<InlineMath math="Y" /> について、<InlineMath math="\bar\nabla_X(fY) = (Xf)Y + f\bar\nabla_XY" /> の法成分は、<InlineMath math="Y" /> が接ベクトルなので <InlineMath math="f\,\mathrm{II}(X,Y)" /> となる。対称性は、<InlineMath math="\mathrm{II}(X,Y) - \mathrm{II}(Y,X) = [X,Y]^\perp = 0" /> による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">形状作用素と法接続</h2>
            <p className="leading-relaxed">法ベクトル場の微分についても、同じように、接成分と法成分に分けます。</p>

            <ContentBox type="definition" title="Definition 6.1-2 (形状作用素と法接続)">
                <p>法ベクトル場 <InlineMath math="\xi" /> と、接ベクトル場 <InlineMath math="X" /> に対し、<InlineMath math="\bar\nabla_X\xi" /> を、接成分と法成分に分ける。</p>
                <BlockMath math="\bar\nabla_X\xi = -A_\xi X + \nabla^\perp_X\xi" />
                <p><InlineMath math="A_\xi : T_pM \to T_pM" /> を<b>形状作用素（shape operator）</b>、<InlineMath math="\nabla^\perp" /> を<b>法接続（normal connection）</b>という。この分解を<b>ワインガルテンの公式（Weingarten formula）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.1-2 (球面の形状作用素)">
                <p>Example 6.1-1 の球面で、法ベクトル場 <InlineMath math="\xi = p" /> に対し、<InlineMath math="D_Xp = X" /> は接ベクトルなので、<InlineMath math="A_pX = -X" />、<InlineMath math="\nabla^\perp_Xp = 0" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">形状作用素は、第二基本形式と、次の関係で結ばれます。</p>

            <ContentBox type="proposition" title="Proposition 6.1-2 (形状作用素と第二基本形式)">
                <p>形状作用素は、自己共役な線形写像で、次が成り立つ。</p>
                <BlockMath math="g(A_\xi X,Y) = \bar g\bigl(\mathrm{II}(X,Y),\xi\bigr)" />
                <p>また、<InlineMath math="\nabla^\perp" /> は、法束の計量的な接続である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\bar g(Y,\xi) = 0" /> を <InlineMath math="X" /> で微分すると、<InlineMath math="0 = \bar g(\bar\nabla_XY,\xi) + \bar g(Y,\bar\nabla_X\xi) = \bar g(\mathrm{II}(X,Y),\xi) - g(Y,A_\xi X)" /> となり、公式を得る。<InlineMath math="\mathrm{II}" /> は対称なので <InlineMath math="A_\xi" /> は自己共役である。法ベクトル場 <InlineMath math="\xi,\eta" /> に対し、<InlineMath math="X\,\bar g(\xi,\eta) = \bar g(\bar\nabla_X\xi,\eta) + \bar g(\xi,\bar\nabla_X\eta)" /> で、接成分 <InlineMath math="-A_\xi X" /> は <InlineMath math="\eta" /> と直交するので、<InlineMath math="X\,\bar g(\xi,\eta) = \bar g(\nabla^\perp_X\xi,\eta) + \bar g(\xi,\nabla^\perp_X\eta)" /> となり、<InlineMath math="\nabla^\perp" /> は計量的である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">具体例として、円柱面を見ます。</p>

            <ContentBox type="example" title="Example 6.1-3 (円柱面)">
                <p><InlineMath math="\mathbb{R}^3" /> の円柱面 <InlineMath math="M = \{x^2+y^2 = 1\}" /> で、単位法ベクトル <InlineMath math="\nu = (x,y,0)" /> をとる。接ベクトル <InlineMath math="e_1 = (-y,x,0)" />（円周方向）、<InlineMath math="e_2 = (0,0,1)" />（軸方向）に対し、<InlineMath math="D_{e_1}\nu = e_1" />、<InlineMath math="D_{e_2}\nu = 0" /> である。よって、<InlineMath math="A_\nu e_1 = -e_1" />、<InlineMath math="A_\nu e_2 = 0" /> で、主曲率は <InlineMath math="-1,0" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">全測地的部分多様体と平均曲率</h2>
            <p className="leading-relaxed">第二基本形式が <InlineMath math="0" /> の部分多様体は、周囲の空間の中で、まっすぐに置かれています。</p>

            <ContentBox type="proposition" title="Proposition 6.1-3 (測地線と第二基本形式)">
                <p><InlineMath math="M" /> の曲線 <InlineMath math="\gamma" /> に対し、<InlineMath math="\bar\nabla_{\gamma'}\gamma' = \nabla_{\gamma'}\gamma' + \mathrm{II}(\gamma',\gamma')" /> である。したがって、次の条件は同値である。</p>
                <p>(a) <InlineMath math="\mathrm{II} = 0" /> である。</p>
                <p>(b) <InlineMath math="M" /> の測地線は、すべて <InlineMath math="\bar M" /> の測地線である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>最初の式は、ガウスの公式で <InlineMath math="X = Y = \gamma'" /> とすればよい。<InlineMath math="(a) \Rightarrow (b)" />：<InlineMath math="M" /> の測地線 <InlineMath math="\gamma" /> は <InlineMath math="\nabla_{\gamma'}\gamma' = 0" /> で、<InlineMath math="\mathrm{II} = 0" /> なので <InlineMath math="\bar\nabla_{\gamma'}\gamma' = 0" /> である。<InlineMath math="(b) \Rightarrow (a)" />：任意の <InlineMath math="v \in T_pM" /> に対し、<InlineMath math="v" /> を初速度とする <InlineMath math="M" /> の測地線をとると、<InlineMath math="0 = \bar\nabla_{\gamma'}\gamma' = \mathrm{II}(v,v)" /> である。<InlineMath math="\mathrm{II}" /> は対称双線形なので、偏極恒等式 <InlineMath math="\mathrm{II}(v,w) = \tfrac14(\mathrm{II}(v+w,v+w) - \mathrm{II}(v-w,v-w))" /> より <InlineMath math="\mathrm{II} = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この性質をもつ部分多様体に、名前をつけます。</p>

            <ContentBox type="definition" title="Definition 6.1-3 (全測地的部分多様体と平均曲率ベクトル)">
                <p><InlineMath math="\mathrm{II} = 0" /> を満たす部分多様体を<b>全測地的（totally geodesic）</b>という。<InlineMath math="k = \dim M" /> と、<InlineMath math="T_pM" /> の正規直交基底 <InlineMath math="e_1,\ldots,e_k" /> に対し、次を<b>平均曲率ベクトル（mean curvature vector）</b>という。</p>
                <BlockMath math="\vec H = \frac1k\sum_{i=1}^k\mathrm{II}(e_i,e_i)" />
            </ContentBox>

            <ContentBox type="example" title="Example 6.1-4 (全測地的な例と平均曲率ベクトル)">
                <p><InlineMath math="\mathbb{R}^n" /> の線型部分空間と、<InlineMath math="S^n" /> の大球面（<InlineMath math="\mathbb{R}^{n+1}" /> の線型部分空間との共通部分）は、全測地的である。<InlineMath math="S^n \subset \mathbb{R}^{n+1}" /> の平均曲率ベクトルは、Example 6.1-1 より <InlineMath math="\vec H = -p" /> で、長さ <InlineMath math="1" /> である。半径 <InlineMath math="r" /> の球面では <InlineMath math="|\vec H| = 1/r" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">超曲面（余次元 <InlineMath math="1" />）の場合について、補足します。</p>

            <ContentBox type="remark" title="超曲面の場合と曲面論との関係">
                <p>余次元 <InlineMath math="1" /> の場合、単位法ベクトル場 <InlineMath math="\nu" /> をとると、<InlineMath math="\mathrm{II}(X,Y) = h(X,Y)\nu" />（<InlineMath math="h(X,Y) = g(A_\nu X,Y)" />）と書けます。<InlineMath math="A_\nu" /> の固有値が主曲率で、その平均が平均曲率です。<InlineMath math="\mathbb{R}^3" /> の曲面の場合は、微分幾何Iの曲面論の第二基本形式と形状作用素に一致します（符号の取り方が、<InlineMath math="\nu" /> の向きと、<InlineMath math="A_\nu = -d\nu" /> の符号で異なる場合があります）。本書では、<InlineMath math="A_\nu X = -(D_X\nu)^T" /> に統一します。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§6.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>第二基本形式は、<InlineMath math="\bar\nabla_XY" /> の法成分で、対称なテンソルである（Definition 6.1-1、Proposition 6.1-1）。</li>
                    <li>形状作用素と法接続は、法ベクトル場の微分の、接成分と法成分である（Definition 6.1-2、Proposition 6.1-2）。</li>
                    <li><InlineMath math="\mathrm{II} = 0" /> は、測地線が保たれることと同値である（Proposition 6.1-3）。</li>
                    <li>平均曲率ベクトルは、<InlineMath math="\mathrm{II}" /> のトレースの平均である（Definition 6.1-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
