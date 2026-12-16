import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig3_1_1 } from '../figures/Figures';

export default function InverseFunctionTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">微分は写像の1次近似です。近似である線形写像が同型ならば、もとの写像も局所的に逆をもつと期待できます。微分積分学の逆写像定理を、多様体の言葉に直します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">ある点で微分が同型であるという条件は、行列式を1つ調べるだけで確かめられます。点ごとの線形代数の情報から、点の近くの写像の性質が従うところが、この定理の強みです。</p>
            <p className="leading-relaxed">まずユークリッド空間の場合の事実を整え、それを座標を通して多様体に移します。次に、その帰結をまとめます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">ユークリッド空間での準備</h2>
            <p className="leading-relaxed">微分積分学の逆写像定理（2-2 微分積分学II の Theorem 9.2-2）は、<InlineMath math="C^1" /> 級の写像に対して <InlineMath math="C^1" /> 級の局所逆写像を与えます。滑らかな写像では、逆も滑らかになることを確かめます。</p>

            <ContentBox type="lemma" title="Lemma 3.1-1 (逆写像の滑らかさ)">
                <p>開集合の間の <InlineMath math="C^1" /> 級の全単射 <InlineMath math="f" /> で、逆写像 <InlineMath math="g" /> も <InlineMath math="C^1" /> 級のものがある。<InlineMath math="f" /> が <InlineMath math="C^\infty" /> 級ならば、<InlineMath math="g" /> も <InlineMath math="C^\infty" /> 級である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="g" /> のヤコビ行列は <InlineMath math="J_g(y) = J_f(g(y))^{-1}" /> である。逆行列の成分は、余因子を行列式で割った有理式なので、行列に滑らかに依存する。<InlineMath math="g" /> が <InlineMath math="C^k" /> 級ならば、右辺は <InlineMath math="C^k" /> 級の写像の合成である。よって <InlineMath math="J_g" /> は <InlineMath math="C^k" /> 級で、<InlineMath math="g" /> は <InlineMath math="C^{k+1}" /> 級となる。帰納法により <InlineMath math="C^\infty" /> 級である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">補題の内容は、逆写像の微分が、もとの微分の逆行列になるという公式に基づいています。逆行列の成分は元の成分の有理式なので、滑らかさが順に引き継がれます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">多様体の逆関数定理</h2>

            <ContentBox type="definition" title="Definition 3.1-1 (局所微分同相写像)">
                <p>滑らかな <InlineMath math="F : M \to N" /> が、各点 <InlineMath math="p" /> の開近傍 <InlineMath math="U" /> を開集合 <InlineMath math="F(U)" /> に微分同相に移すとき、<b>局所微分同相写像（local diffeomorphism）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.1-1 (直線を円周に巻く)">
                <p><InlineMath math="F : \mathbb{R} \to S^1" />、<InlineMath math="F(t) = (\cos t, \sin t)" /> は、長さ <InlineMath math="2\pi" /> 未満の開区間を開弧に微分同相に移すので、局所微分同相写像である。<InlineMath math="F(0) = F(2\pi)" /> なので、微分同相写像ではない。</p>
            </ContentBox>

            <Figure label="Figure 3.1-1" caption={<>直線を円周に巻く写像。</>}>
                <Fig3_1_1 />
            </Figure>
            <p className="leading-relaxed">微分が同型な点の近くでは、局所的な微分同相が得られます。</p>

            <ContentBox type="theorem" title="Theorem 3.1-1 (逆関数定理)">
                <p>滑らかな <InlineMath math="F : M \to N" /> の点 <InlineMath math="p" /> で <InlineMath math="dF_p" /> が線形同型ならば、<InlineMath math="p" /> の開近傍 <InlineMath math="U" /> で、<InlineMath math="F : U \to F(U)" /> が開集合への微分同相写像となるものがある。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="p" /> と <InlineMath math="F(p)" /> のチャートで表した写像を <InlineMath math="f" /> とする。<InlineMath math="dF_p" /> が同型なので次元は等しく、Proposition 2.3-2 より <InlineMath math="f" /> のヤコビ行列は正則である。2-2 微分積分学II の Theorem 9.2-2 より <InlineMath math="f" /> は局所的に <InlineMath math="C^1" /> 級の逆をもち、Lemma 3.1-1 よりその逆は滑らかである。チャートで戻せばよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">定理を全体に適用すると、次の系を得ます。</p>

            <ContentBox type="corollary" title="Corollary 3.1-1 (大域化)">
                <p>すべての点で <InlineMath math="dF_p" /> が同型ならば、<InlineMath math="F" /> は局所微分同相写像で、開写像である。さらに全単射ならば、微分同相写像である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>前半は Theorem 3.1-1 による。全単射の場合、逆写像は各点の近くで局所的な逆と一致するので滑らかである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">座標系を作る道具としても使えます。</p>

            <ContentBox type="corollary" title="Corollary 3.1-2 (座標の判定)">
                <p><InlineMath math="n" /> 次元多様体の点 <InlineMath math="p" /> の近くの滑らかな関数 <InlineMath math="f^1, \ldots, f^n" /> について、<InlineMath math="F = (f^1, \ldots, f^n)" /> の微分 <InlineMath math="dF_p" /> が同型ならば、<InlineMath math="f^1, \ldots, f^n" /> は <InlineMath math="p" /> の近くの局所座標である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 3.1-1 より <InlineMath math="F" /> は <InlineMath math="p" /> の近傍から <InlineMath math="\mathbb{R}^n" /> の開集合への微分同相写像である。座標変換が滑らかなので、極大アトラスに属する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">定理の結論は、あくまで点の近くについてのものです。どの点でも局所的に逆があるからといって、全体で逆があるとは限りません。円周に巻く写像が典型的な例です。</p>

            <p className="leading-relaxed">座標の例で、局所と大域の違いを確かめます。</p>

            <ContentBox type="example" title="Example 3.1-2 (極座標が使える範囲)">
                <p><InlineMath math="F(r,\theta) = (r\cos\theta, r\sin\theta)" /> のヤコビ行列の行列式は <InlineMath math="r" /> である。<InlineMath math="r \ne 0" /> の点の近くでは局所微分同相だが、<InlineMath math="\theta" /> が <InlineMath math="2\pi" /> ずれた点は同じ点に移る。局所的な逆は、大域的な逆を意味しない。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="仮定を外すと">
                <p><InlineMath math="f(x) = x^3" /> は滑らかな全単射ですが、<InlineMath math="f'(0) = 0" /> で、逆写像は <InlineMath math="0" /> で微分できません。微分が同型であることは、逆が「滑らかに」存在するための本質的な条件です。</p>
            </ContentBox>
            <p className="leading-relaxed">逆関数定理は、多様体の局所理論の土台です。次節では、微分が同型でない場合に、写像がどのような標準の形になるかを調べます。</p>

            <ContentBox type="note" title="§3.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>滑らかな写像の局所逆写像は、滑らかである（Lemma 3.1-1）。</li>
                    <li>微分が同型な点の近くで、写像は局所微分同相になる（Theorem 3.1-1）。</li>
                    <li>微分が独立な <InlineMath math="n" /> 個の関数は、局所座標になる（Corollary 3.1-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
