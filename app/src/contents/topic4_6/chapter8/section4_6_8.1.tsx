import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig8_1_2 } from '../figures/Figures';

export default function DeRhamCohomology() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">閉形式はいつも完全形式でしょうか。角の形式 <InlineMath math="\omega_\theta" /> はそうでない例でした。この「ずれ」の大きさは、多様体の穴のあき方を反映します。これを測るのがド・ラームコホモロジーです。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed"><InlineMath math="d\eta = \omega" /> という方程式は、局所的には、閉であれば解けます。全体で解けるかどうかは、空間の形に依存します。解けない度合いを、ベクトル空間の次元で測ります。</p>
            <p className="leading-relaxed">この空間がコホモロジーです。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">定義</h2>
            <p className="leading-relaxed"><InlineMath math="d \circ d = 0" /> より、完全形式は閉形式です。そこで商空間を考えます。</p>

            <ContentBox type="definition" title="Definition 8.1-1 (ド・ラームコホモロジー)">
                <p><InlineMath math="Z^k(M) = \{\omega \in \Omega^k \mid d\omega = 0\}" />、<InlineMath math="B^k(M) = d\,\Omega^{k-1}" />（<InlineMath math="B^0 = 0" />）とする。商ベクトル空間</p>
                <BlockMath math="H^k_{\mathrm{dR}}(M) = Z^k(M)/B^k(M)" />
                <p>を <InlineMath math="k" /> 次の<b>ド・ラームコホモロジー（de Rham cohomology）</b>という。以下 <InlineMath math="H^k(M)" /> と書き、閉形式 <InlineMath math="\omega" /> の類を <InlineMath math="[\omega]" /> と表す。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 8.1-1 (直線)">
                <p><InlineMath math="\mathbb{R}" /> の <InlineMath math="0" /> 次の閉形式は定数なので <InlineMath math="H^0 = \mathbb{R}" /> である。1-形式 <InlineMath math="f\,dx" /> は、原始関数 <InlineMath math="F" /> により <InlineMath math="dF = f\,dx" /> と書けるので <InlineMath math="H^1 = 0" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed"><InlineMath math="0" /> 次は連結成分を数えます。</p>

            <ContentBox type="proposition" title="Proposition 8.1-1 (0次のコホモロジー)">
                <p><InlineMath math="M" /> の連結成分が <InlineMath math="m" /> 個ならば、<InlineMath math="H^0(M) \cong \mathbb{R}^m" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="H^0 = Z^0" /> は <InlineMath math="df = 0" /> の関数の全体である。Proposition 5.2-1 (2) より、<InlineMath math="f" /> は各連結成分で定数である。多様体の連結成分は開集合なので、成分ごとの定数は自由に選べる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">コホモロジーの元は、閉形式を、完全形式の違いを無視して同一視した類です。同じ類の形式は、閉じた図形の上での積分値が一致します。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">写像との両立</h2>
            <p className="leading-relaxed">引き戻しは <InlineMath math="d" /> と可換なので、コホモロジーに作用します。</p>

            <ContentBox type="proposition" title="Proposition 8.1-2 (関手性)">
                <p>滑らかな <InlineMath math="F : M \to N" /> は、<InlineMath math="F^*[\omega] = [F^*\omega]" /> により線形写像 <InlineMath math="F^* : H^k(N) \to H^k(M)" /> を定め、次が成り立つ。</p>
                <BlockMath math="(G \circ F)^* = F^* \circ G^*, \qquad \mathrm{id}^* = \mathrm{id}" />
                <p>とくに微分同相な多様体のコホモロジーは同型である。またウェッジ積は積 <InlineMath math="H^k \times H^l \to H^{k+l}" /> を定める。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 6.4-1 より <InlineMath math="F^*" /> は閉形式を閉形式に、完全形式を完全形式に移す。合成の式も同じ定理による。積については、<InlineMath math="\omega, \eta" /> が閉ならば <InlineMath math="\omega \wedge \eta" /> は閉で、<InlineMath math="d\alpha \wedge \eta = d(\alpha \wedge \eta)" /> は完全である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">引き戻しがコホモロジーに作用することから、微分同相な多様体のコホモロジーは同型になります。したがって、コホモロジーの次元は、多様体を区別する不変量です。</p>
            <p className="leading-relaxed">円周の場合は、1次のコホモロジーが1次元になります。閉じた曲線を1周する積分の値が、類を完全に区別するからです。このように、積分は類を調べる具体的な手段になります。</p>

            <p className="leading-relaxed">非自明なコホモロジーは、積分で検出できます。</p>

            <ContentBox type="example" title="Example 8.1-2 (穴のあいた平面)">
                <p><InlineMath math="\mathbb{R}^2 \setminus \{0\}" /> の <InlineMath math="\omega_\theta" /> は閉で、単位円周上の線積分が <InlineMath math="2\pi \ne 0" /> なので完全でない（Theorem 5.2-1）。よって <InlineMath math="[\omega_\theta] \ne 0" />、<InlineMath math="H^1 \ne 0" /> である。</p>
            </ContentBox>

            <Figure label="Figure 8.1-1" caption={<>穴のあいた平面の閉形式。</>}>
                <Fig8_1_2 />
            </Figure>
            <p className="leading-relaxed">一般に、<InlineMath math="M" /> がコンパクトで境界のない向き付けられた <InlineMath math="n" /> 次元多様体ならば、体積形式の積分は正です。Corollary 7.5-1 より完全でないので、<InlineMath math="H^n(M) \ne 0" /> となります。</p>

            <ContentBox type="remark" title="解析と位相の橋">
                <p>コホモロジーは微分方程式 <InlineMath math="d\eta = \omega" /> の可解性という解析の問題から定義されます。ところが次節以降で見るように、その次元は多様体の形だけで決まります。解析の言葉で位相の情報が取り出せるのです。</p>
            </ContentBox>
            <p className="leading-relaxed">コホモロジーを定義から直接計算するのは難しいことが多いです。次節以降で、ホモトピーや分割を使った計算の方法を整えます。</p>

            <ContentBox type="note" title="§8.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="H^k" /> は、閉形式を完全形式で割った商空間である（Definition 8.1-1）。</li>
                    <li><InlineMath math="H^0" /> の次元は連結成分の個数である（Proposition 8.1-1）。</li>
                    <li>滑らかな写像は、コホモロジーの線形写像を引き起こす（Proposition 8.1-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
