import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ParametrizationTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">円は <InlineMath math="(\cos t, \sin t)" /> でパラメータ表示できます。楕円曲線で三角関数の役割を果たすのが <InlineMath math="\wp" /> と <InlineMath math="\wp'" /> です。本節では、複素トーラスと楕円曲線が同型であることを、両方向から示します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">円は、三角関数を使えば1つの変数で表せます。それによって、円の上の問題は直線の上の問題になりました。楕円曲線でも同じことをするのが目標です。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">トーラスから曲線へ</h2>
            <p className="leading-relaxed">格子 <InlineMath math="\Lambda" /> の不変量が定める楕円曲線を <InlineMath math="E_\Lambda" /> と書きます。Proposition 3.5-1 より <InlineMath math="\Delta \ne 0" /> なので、これは実際に楕円曲線です。</p>

            <ContentBox type="theorem" title="Theorem 5.2-1 (パラメトライゼーション定理)">
                <p>次の写像は双正則写像である。ただし <InlineMath math="z \in \Lambda" /> の像は <InlineMath math="O" /> とする。</p>
                <BlockMath math="\Phi : \mathbb{C}/\Lambda \to E_\Lambda, \quad z \mapsto [\wp(z) : \wp'(z) : 1]" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>周期性より <InlineMath math="\Phi" /> は定まり、Theorem 3.4-1 より像は <InlineMath math="E_\Lambda" /> にある。<InlineMath math="0" /> の近くでは <InlineMath math="\Phi(z) = [z^3\wp : z^3\wp' : z^3]" /> で、第2成分が <InlineMath math="-2" /> に近づくので正則である。</p>
                <p>全射性を示す。<InlineMath math="(x, y)" /> を曲線上の点とする。Theorem 2.4-3 より <InlineMath math="\wp(z) = x" /> となる <InlineMath math="z" /> があり、<InlineMath math="\wp'(z)^2 = y^2" /> である。必要なら <InlineMath math="z" /> を <InlineMath math="-z" /> に替えて <InlineMath math="\wp'(z) = y" /> にできる。</p>
                <p>単射性を示す。<InlineMath math="\Phi(z) = \Phi(w)" /> なら、Corollary 3.2-1 より <InlineMath math="z \equiv \pm w" /> である。<InlineMath math="z \equiv -w" /> のときは <InlineMath math="\wp'(w) = \wp'(z) = -\wp'(w)" /> より <InlineMath math="\wp'(w) = 0" /> で、<InlineMath math="w" /> は半周期となり <InlineMath math="z \equiv w" /> である。リーマン面の間の正則な全単射は双正則である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">これで、3次曲線の点が複素数 <InlineMath math="z" />（格子を法とする）で一意に表せることがわかりました。</p>

            <ContentBox type="example" title="Example 5.2-1 (半周期の像)">
                <p><InlineMath math="\wp'(\omega_j/2) = 0" /> なので、<InlineMath math="\Phi(\omega_j/2) = (e_j, 0)" /> である。3つの半周期は、曲線が <InlineMath math="x" /> 軸と交わる3点に対応する。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">曲線から格子へ</h2>
            <p className="leading-relaxed">トーラスから曲線が作れることがわかりました。残るのは、すべての楕円曲線がこの方法で得られるかという問いです。これは自明ではありません。</p>

            <p className="leading-relaxed">逆に、勝手に与えた楕円曲線も、ある格子から得られます。</p>

            <ContentBox type="theorem" title="Theorem 5.2-2 (一意化定理)">
                <p><InlineMath math="\Delta \ne 0" /> を満たす任意の <InlineMath math="g_2, g_3" /> に対し、<InlineMath math="g_2(\Lambda) = g_2" />、<InlineMath math="g_3(\Lambda) = g_3" /> となる格子 <InlineMath math="\Lambda" /> がただ1つ存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>曲線 <InlineMath math="E" /> は種数 <InlineMath math="1" /> のコンパクトリーマン面で、<InlineMath math="\omega = dx/y" /> は零点のない正則1形式である。Theorem 1.4-1 より、<InlineMath math="\displaystyle u = \int_O^P\omega" /> は <InlineMath math="E" /> から <InlineMath math="\mathbb{C}/\Lambda" /> への双正則写像となる（<InlineMath math="\Lambda" /> は周期格子）。その逆で <InlineMath math="x, y" /> を <InlineMath math="u" /> の楕円関数とみると、<InlineMath math="dx/du = y" /> である。</p>
                <p>点 <InlineMath math="O" /> の近くの局所座標を調べると、<InlineMath math="x = u^{-2} + c_0 + O(u^2)" /> である。<InlineMath math="x" /> は偶関数で極は <InlineMath math="0" /> だけなので、<InlineMath math="x - \wp(u; \Lambda)" /> は定数 <InlineMath math="c_0" /> である。<InlineMath math="(x')^2 = 4x^3 - g_2x - g_3" /> の <InlineMath math="u^{-4}" /> の係数を比べると <InlineMath math="c_0 = 0" />、よって <InlineMath math="x = \wp" /> である。2つの微分方程式を引くと</p>
                <BlockMath math="(g_2(\Lambda) - g_2)\,\wp + (g_3(\Lambda) - g_3) = 0" />
                <p>となり、<InlineMath math="\wp" /> は定数でないので係数はともに <InlineMath math="0" /> である。一意性は、<InlineMath math="g_2, g_3" /> が <InlineMath math="\wp" /> の極の集合 <InlineMath math="\Lambda" /> を決めることによる（Corollary 3.4-2）。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">2つの定理を合わせると、複素トーラスと楕円曲線は同じものの2つの表し方です。</p>

            <ContentBox type="example" title="Example 5.2-2 (レムニスケートの曲線)">
                <p><InlineMath math="y^2 = 4x^3 - 4x" /> の周期格子は、<InlineMath math="g_3 = 0" /> なので正方格子の相似である。実周期は次の値になる。</p>
                <BlockMath math="\omega_1 = 2\int_1^\infty\frac{dx}{\sqrt{4x^3 - 4x}} \approx 2.6221" />
            </ContentBox>
            <p className="leading-relaxed">対応する格子が存在するとわかっても、周期の具体的な値を知るには積分を計算します。そのために、微分形式の対応を確かめます。</p>

            <p className="leading-relaxed">周期の値は、第1章の方法で計算できます。</p>

            <ContentBox type="proposition" title="Proposition 5.2-1 (微分形式の対応)">
                <p><InlineMath math="\Phi" /> により、<InlineMath math="E_\Lambda" /> の正則1形式 <InlineMath math="dx/y" /> は <InlineMath math="\mathbb{C}/\Lambda" /> の <InlineMath math="dz" /> に引き戻される。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="x = \wp(z)" />、<InlineMath math="y = \wp'(z)" /> より <InlineMath math="dx/y = \wp'(z)\,dz/\wp'(z) = dz" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">微分形式が対応するので、曲線の上の積分は、複素平面の上の単純な積分になります。第1章の楕円積分は、この対応を逆にたどったものでした。</p>

            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="一意化という言葉">
                <p>曲線の多価性を、単連結な面 <InlineMath math="\mathbb{C}" /> の上の1価関数で解消することを一意化といいます。複素解析の一意化定理は、これがすべてのリーマン面でできることを述べています。種数 <InlineMath math="1" /> の場合には、普遍被覆が <InlineMath math="\mathbb{C}" /> で、被覆写像が <InlineMath math="\wp" /> と <InlineMath math="\wp'" /> で具体的に書けるのです。</p>
            </ContentBox>
            <p className="leading-relaxed">解析的な対象であるトーラスと、代数的な対象である3次曲線が一致しました。一方で容易な問題を、他方に移して解くことができます。</p>

            <ContentBox type="note" title="§5.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="z \mapsto (\wp(z), \wp'(z))" /> は <InlineMath math="\mathbb{C}/\Lambda" /> と <InlineMath math="E_\Lambda" /> の同型を与える（Theorem 5.2-1）。</li>
                    <li>すべての楕円曲線は、ただ1つの格子からこの方法で得られる（Theorem 5.2-2）。</li>
                    <li>正則1形式 <InlineMath math="dx/y" /> は <InlineMath math="dz" /> に対応する（Proposition 5.2-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
