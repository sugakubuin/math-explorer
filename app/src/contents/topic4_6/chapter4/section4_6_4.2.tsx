import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4_2_2 } from '../figures/Figures';

export default function TangentBundleAndVectorFields() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">すべての接空間を集めると、それ自身が <InlineMath math="2n" /> 次元の多様体になります。その切断が、各点に滑らかに接ベクトルを配るベクトル場です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">ベクトル場は、風の速度の分布のように、各点に矢印を1本ずつ与えるものです。矢印が点とともに滑らかに変わることを、接束への滑らかな写像という形で表します。</p>
            <p className="leading-relaxed">これが切断の考え方です。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">接束</h2>

            <ContentBox type="theorem" title="Theorem 4.2-1 (接束)">
                <p><InlineMath math="n" /> 次元多様体 <InlineMath math="M" /> に対し、<InlineMath math="\displaystyle TM = \bigsqcup_pT_pM" /> は階数 <InlineMath math="n" /> のベクトル束で、<InlineMath math="2n" /> 次元の滑らかな多様体である。これを<b>接束（tangent bundle）</b>という。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>チャート <InlineMath math="(U, \varphi)" /> の上で、<InlineMath math="v \in T_pM" /> に座標ベクトルに関する成分 <InlineMath math="(v^1, \ldots, v^n)" /> を対応させる線形同型を <InlineMath math="\Phi_{\varphi,p}" /> とする。Corollary 2.2-1 より、2つのチャートの間の変換はヤコビ行列 <InlineMath math="\partial y^j/\partial x^i" /> で、<InlineMath math="p" /> について滑らかである。Theorem 4.1-1 を適用する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">最も簡単な円周の場合を調べます。</p>

            <ContentBox type="example" title="Example 4.2-1 (円周の接束)">
                <p><InlineMath math="S^1" /> の各点 <InlineMath math="(x,y)" /> に接ベクトル <InlineMath math="(-y, x)" /> をとると、どこでも <InlineMath math="0" /> でない。Proposition 4.1-2 より <InlineMath math="TS^1" /> は自明束 <InlineMath math="S^1 \times \mathbb{R}" /> と同型である。</p>
            </ContentBox>
            <p className="leading-relaxed">滑らかな写像 <InlineMath math="F" /> の微分は、まとめて <InlineMath math="dF : TM \to TN" /> という写像になります。座標では <InlineMath math="(x, v) \mapsto (F(x), DF(x)v)" /> なので滑らかです。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">接束の座標は、底の点の座標と、接ベクトルの成分を並べたものです。座標変換は、点については元の読み替え、成分についてはヤコビ行列の掛け算になります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">ベクトル場</h2>

            <ContentBox type="definition" title="Definition 4.2-1 (ベクトル場)">
                <p>接束の切断を<b>ベクトル場（vector field）</b>という。その全体を <InlineMath math="\mathfrak{X}(M)" /> と書く。局所座標では次のように表される。</p>
                <BlockMath math="X = \sum_{i=1}^n X^i\frac{\partial}{\partial x^i}" />
            </ContentBox>

            <ContentBox type="example" title="Example 4.2-2 (回転のベクトル場)">
                <p><InlineMath math="\mathbb{R}^3" /> の <InlineMath math="X = -y\,\partial/\partial x + x\,\partial/\partial y" /> は、<InlineMath math="z" /> 軸まわりの回転の速度場である。各点で <InlineMath math="X(x^2+y^2+z^2) = 0" /> なので、<InlineMath math="S^2" /> に接し、<InlineMath math="S^2" /> のベクトル場を定める。南北の極で <InlineMath math="0" /> になる。</p>
            </ContentBox>

            <Figure label="Figure 4.2-1" caption={<>球面上の回転のベクトル場。</>}>
                <Fig4_2_2 />
            </Figure>
            <p className="leading-relaxed">ベクトル場は関数に作用し、<InlineMath math="(Xf)(p) = X_pf" /> となります。この作用で滑らかさを判定でき、さらにベクトル場は作用だけで特徴づけられます。</p>

            <ContentBox type="proposition" title="Proposition 4.2-1 (関数への作用)">
                <p>各点に接ベクトルを対応させる <InlineMath math="X" /> について、次は同値である。</p>
                <p>(1) <InlineMath math="X" /> は滑らかなベクトル場である。</p>
                <p>(2) 局所座標の成分 <InlineMath math="X^i" /> はすべて滑らかである。</p>
                <p>(3) すべての <InlineMath math="f \in C^\infty(M)" /> で <InlineMath math="Xf" /> は滑らかである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) と (2) は接束の座標の定義から同値である。(2) ならば <InlineMath math="\displaystyle Xf = \sum X^i\,\partial f/\partial x^i" /> は滑らかである。(3) のとき、点の近くで座標関数 <InlineMath math="x^i" /> と一致する全体の滑らかな関数 <InlineMath math="f" /> を切断関数でつくると、そこで <InlineMath math="X^i = Xf" /> は滑らかである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">逆向きの対応も成り立ちます。</p>

            <ContentBox type="theorem" title="Theorem 4.2-2 (導分との対応)">
                <p>線形写像 <InlineMath math="D : C^\infty(M) \to C^\infty(M)" /> が <InlineMath math="D(fg) = fDg + gDf" /> を満たすならば、<InlineMath math="D = X" /> となるベクトル場 <InlineMath math="X" /> がただ1つ存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>各点で <InlineMath math="X_pf = (Df)(p)" /> とおくと、<InlineMath math="X_p" /> は <InlineMath math="p" /> における導分である。<InlineMath math="Xf = Df" /> は滑らかなので、Proposition 4.2-1 より <InlineMath math="X" /> は滑らかである。一意性は、<InlineMath math="X_p" /> が <InlineMath math="Xf" /> の <InlineMath math="p" /> での値から定まることによる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">ベクトル場には2つの見方がありました。各点の矢印としての見方と、関数を関数に移す微分作用素としての見方です。後者を使うと、座標を使わない計算ができるようになります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">写像で関係するベクトル場</h2>
            <p className="leading-relaxed">写像 <InlineMath math="F" /> でベクトル場を移すことは、一般にはできません。そこで次の関係を考えます。</p>

            <ContentBox type="definition" title="Definition 4.2-2 (F関係)">
                <p><InlineMath math="F : M \to N" /> について、<InlineMath math="X \in \mathfrak{X}(M)" /> と <InlineMath math="Y \in \mathfrak{X}(N)" /> がすべての点で</p>
                <BlockMath math="dF_p(X_p) = Y_{F(p)}" />
                <p>を満たすとき、<InlineMath math="X" /> と <InlineMath math="Y" /> は <b><InlineMath math="F" /> 関係</b>にあるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.2-3 (直線と円周)">
                <p><InlineMath math="F(t) = (\cos t, \sin t)" /> とする。<InlineMath math="\partial/\partial t" /> は、円周の回転場 <InlineMath math="-y\,\partial/\partial x + x\,\partial/\partial y" /> と <InlineMath math="F" /> 関係にある。</p>
            </ContentBox>
            <p className="leading-relaxed">定義を関数への作用で書くと、<InlineMath math="g \in C^\infty(N)" /> に対して <InlineMath math="X(g \circ F) = (Yg) \circ F" /> となります。<InlineMath math="F" /> が微分同相写像の場合は、<InlineMath math="Y" /> は <InlineMath math="X" /> から一意に定まります。これを <InlineMath math="F_*X" /> と書き、<b>押し出し</b>といいます。</p>

            <ContentBox type="remark" title="球面の毛はとかせない">
                <p><InlineMath math="S^2" /> には、いたるところ <InlineMath math="0" /> でないベクトル場がありません。地球上の風は、どこかで必ず無風になります。したがって <InlineMath math="TS^2" /> は自明束ではありません。この事実の証明は §8.4 で扱います。</p>
            </ContentBox>
            <p className="leading-relaxed">写像でベクトル場を移すには、特別な条件が必要でした。次節では、ベクトル場に沿って点を動かすという、時間発展の見方を導入します。</p>

            <ContentBox type="note" title="§4.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>接空間の全体は接束という階数 <InlineMath math="n" /> のベクトル束になる（Theorem 4.2-1）。</li>
                    <li>ベクトル場は接束の切断で、関数の導分と同じものである（Theorem 4.2-2）。</li>
                    <li>写像で対応するベクトル場は、<InlineMath math="F" /> 関係として扱う（Definition 4.2-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
