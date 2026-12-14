import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig7_1_2 } from '../figures/Figures';

export default function Orientations() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">面積分では、面の「表と裏」を決めないと符号が定まりません。多様体全体で一貫して向きを選べるかどうかは、その多様体の大域的な性質です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">曲面の上で量を積分するには、どちらの向きに回るかを決めておく必要があります。小さな範囲ではいつでも決められますが、それを全体で矛盾なくつなげられるかは別の問題です。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">向き付け</h2>
            <p className="leading-relaxed">ベクトル空間の向きは、基底の変換行列の行列式の符号で定まります。多様体では、各接空間の向きを滑らかにそろえます。</p>

            <ContentBox type="definition" title="Definition 7.1-1 (向き付け)">
                <p>どの座標変換のヤコビ行列式も正であるアトラスを、<b>向きのついたアトラス（oriented atlas）</b>という。そのようなアトラスをもつ多様体は<b>向き付け可能（orientable）</b>であるという。向きのついた極大なアトラスを1つ選ぶことを<b>向き付け（orientation）</b>といい、そのチャートを正の向きのチャートという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.1-1 (円周)">
                <p>円周の角座標は、座標変換が <InlineMath math="\theta \mapsto \theta + 2\pi m" /> で、微分は <InlineMath math="1" /> である。よって <InlineMath math="S^1" /> は向き付け可能で、反時計回りを正とする向きが定まる。</p>
            </ContentBox>
            <p className="leading-relaxed">向き付けられた多様体では、各接空間 <InlineMath math="T_pM" /> の向きが、正の向きのチャートの座標基底によって定まります。ヤコビ行列式が正なので、この向きはチャートによりません。連結な向き付け可能多様体の向き付けは、ちょうど2つあります。</p>

            <ContentBox type="proposition" title="Proposition 7.1-1 (向きの比較)">
                <p><InlineMath math="M, N" /> を向き付けられた <InlineMath math="n" /> 次元多様体、<InlineMath math="F : M \to N" /> を局所微分同相写像とする。<InlineMath math="M" /> が連結ならば、<InlineMath math="F" /> はすべての点で向きを保つか、すべての点で向きを反転する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>正の向きのチャートで表した <InlineMath math="F" /> のヤコビ行列式の符号は、チャートの選び方によらない。この符号は <InlineMath math="0" /> にならず連続なので局所定数で、連結性より定数である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">向き付け可能で連結な多様体には、向きがちょうど2つあります。一方を選ぶことは、正の基底とは何かを全体で決めることです。球面やトーラスには、このような選択ができます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">向き付け不可能な例</h2>

            <ContentBox type="example" title="Example 7.1-2 (メビウスの帯)">
                <p><InlineMath math="\tau(x,y) = (x+1, -y)" /> とし、<InlineMath math="\mathbb{R} \times (-1,1)" /> で点 <InlineMath math="z" /> と <InlineMath math="\tau z" /> を同一視した曲面 <InlineMath math="B" /> を<b>メビウスの帯（Möbius band）</b>という。商写像 <InlineMath math="q" /> は局所微分同相で、<InlineMath math="q \circ \tau = q" /> である。</p>
            </ContentBox>

            <Figure label="Figure 7.1-1" caption={<>メビウスの帯。</>}>
                <Fig7_1_2 />
            </Figure>
            <p className="leading-relaxed">向き付けできないことを示すには、あらゆるアトラスを調べるわけにはいきません。向きを必ず逆にする変換が、帯の構成に含まれていることを利用します。</p>
            <p className="leading-relaxed">変換が向きを逆にすれば、どう貼り合わせても矛盾が生じます。この考え方は、他の非自明な例にも使えます。商として作った空間では、特に有効な判定法です。</p>

            <p className="leading-relaxed">この帯に向きが入らないことを、上の命題で示します。</p>

            <ContentBox type="proposition" title="Proposition 7.1-2 (メビウスの帯の向き付け不可能性)">
                <p>メビウスの帯は向き付け可能でない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>向き付けがあるとする。Proposition 7.1-1 より、連結な <InlineMath math="\mathbb{R} \times (-1,1)" /> 上で <InlineMath math="q" /> は向きを一様に保つか反転する。一方 <InlineMath math="\tau" /> のヤコビ行列式は <InlineMath math="-1" /> なので、<InlineMath math="\tau" /> は向きを反転する。<InlineMath math="q = q \circ \tau" /> の両辺の符号を比べると、一方は他方の <InlineMath math="-1" /> 倍となり矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="裏表のない曲面">
                <p>メビウスの帯の中心線に沿って1周すると、左右が入れ替わって戻ってきます。閉じた曲面では、クラインの壺や実射影平面が向き付け不可能です。これらは3次元空間に自己交差なしには置けません。</p>
            </ContentBox>
            <p className="leading-relaxed">向きは、積分の符号を定めるための追加の情報です。次節では、この情報を1つの微分形式で表す方法を調べます。</p>

            <ContentBox type="note" title="§7.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ヤコビ行列式が正のアトラスをもつ多様体が、向き付け可能である（Definition 7.1-1）。</li>
                    <li>連結な多様体の局所微分同相は、向きを一様に保つか反転する（Proposition 7.1-1）。</li>
                    <li>メビウスの帯は向き付け可能でない（Proposition 7.1-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
