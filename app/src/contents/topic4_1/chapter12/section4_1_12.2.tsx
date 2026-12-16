import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function HilleYosidaTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">どのような作用素 <InlineMath math="A" /> が半群を生成するのでしょうか。これに完全に答えるのがヒレ＝吉田の定理です。条件はレゾルベントのノルム評価だけで、微分方程式が時間発展の問題として解けるかを判定できます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">吉田近似</h2>
            <p className="leading-relaxed">非有界な <InlineMath math="A" /> を、有界な作用素で近似します。有界な作用素なら、指数関数を級数で定義できます。<InlineMath math="\lambda \to \infty" /> で近似がもとの作用素に近づくことを示し、近似の指数関数の極限として半群を作るのが、この節の証明の方針です。閉作用素 <InlineMath math="A" /> が <InlineMath math="(0,\infty) \subset \rho(A)" /> を満たすとき、<InlineMath math="R_\lambda = (\lambda - A)^{-1}" /> が定まります。</p>

            <ContentBox type="definition" title="Definition 12.2-1 (吉田近似)">
                <p><InlineMath math="\lambda > 0" /> に対し、次の有界作用素を <InlineMath math="A" /> の<b>吉田近似（Yosida approximation）</b>という。</p>
                <BlockMath math="A_\lambda = \lambda AR_\lambda = \lambda^2R_\lambda - \lambda I" />
            </ContentBox>

            <ContentBox type="example" title="Example 12.2-1 (数の場合)">
                <p><InlineMath math="A = -a" />（<InlineMath math="a > 0" /> の定数倍）では <InlineMath math="A_\lambda = -\lambda a/(\lambda + a)" /> で、<InlineMath math="\lambda \to \infty" /> のとき <InlineMath math="-a" /> に収束する。</p>
            </ContentBox>
            <p className="leading-relaxed">レゾルベントの評価があれば、吉田近似はもとの作用素に収束します。</p>

            <ContentBox type="lemma" title="Lemma 12.2-1 (吉田近似の収束)">
                <p><InlineMath math="A" /> が稠密に定義された閉作用素で、<InlineMath math="\lambda > 0" /> で <InlineMath math="\|R_\lambda\| \le 1/\lambda" /> とする。<InlineMath math="\lambda \to \infty" /> のとき、すべての <InlineMath math="x" /> で</p>
                <BlockMath math="\lambda R_\lambda x \to x" />
                <p>であり、<InlineMath math="x \in D(A)" /> で</p>
                <BlockMath math="A_\lambda x \to Ax" />
                <p>である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="x \in D(A)" /> では <InlineMath math="\lambda R_\lambda x - x = R_\lambda Ax" /> で、ノルムは <InlineMath math="\|Ax\|/\lambda \to 0" /> である。<InlineMath math="\|\lambda R_\lambda\| \le 1" /> と <InlineMath math="D(A)" /> の稠密性から、すべての <InlineMath math="x" /> で <InlineMath math="\lambda R_\lambda x \to x" /> となる。<InlineMath math="x \in D(A)" /> では <InlineMath math="A_\lambda x = \lambda R_\lambda Ax \to Ax" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ヒレ＝吉田の定理</h2>
            <p className="leading-relaxed">縮小半群を生成する条件を述べます。縮小とは、すべての <InlineMath math="t \geq 0" /> で作用素ノルムが <InlineMath math="1" /> 以下になることで、解のノルムが時間とともに増えない時間発展を表します。</p>

            <ContentBox type="theorem" title="Theorem 12.2-1 (ヒレ＝吉田の定理（縮小半群）)">
                <p>バナッハ空間の作用素 <InlineMath math="A" /> が縮小 <InlineMath math="C_0" />半群を生成することは、次の3条件がすべて成り立つことと同値である。</p>
                <p>(1) <InlineMath math="A" /> は閉作用素で、<InlineMath math="D(A)" /> は稠密である。</p>
                <p>(2)</p>
                <BlockMath math="(0,\infty) \subset \rho(A)" />
                <p>である。</p>
                <p>(3) すべての <InlineMath math="\lambda > 0" /> で次が成り立つ。</p>
                <BlockMath math="\|(\lambda - A)^{-1}\| \le \frac{1}{\lambda}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>必要性は Theorem 12.1-2 と Theorem 12.1-3（<InlineMath math="M = 1" />、<InlineMath math="\omega = 0" />）である。</p>
                <p>十分性を示す。<InlineMath math="A_\lambda" /> は有界なので <InlineMath math="e^{tA_\lambda}" /> が定まり</p>
                <BlockMath math="\|e^{tA_\lambda}\| \le e^{-\lambda t}e^{t\lambda^2\|R_\lambda\|} \le 1" />
                <p>である。<InlineMath math="A_\lambda" /> と <InlineMath math="A_\mu" /> は可換なので、<InlineMath math="s \mapsto e^{(t-s)A_\mu}e^{sA_\lambda}x" /> を微分して積分すると</p>
                <BlockMath math="\|e^{tA_\lambda}x - e^{tA_\mu}x\| \le t\|A_\lambda x - A_\mu x\|" />
                <p>を得る。Lemma 12.2-1 より、<InlineMath math="x \in D(A)" /> では <InlineMath math="e^{tA_\lambda}x" /> が <InlineMath math="t" /> の有界区間で一様に収束する。<InlineMath math="\|e^{tA_\lambda}\| \le 1" /> と稠密性により、すべての <InlineMath math="x" /> で収束する。極限 <InlineMath math="T(t)" /> は縮小で、半群の性質と強連続性を受け継ぐ。</p>
                <p><InlineMath math="T" /> の生成作用素を <InlineMath math="B" /> とする。<InlineMath math="x \in D(A)" /> に対し <InlineMath math="\displaystyle e^{tA_\lambda}x - x = \int_0^te^{sA_\lambda}A_\lambda x\,ds" /> の極限をとると <InlineMath math="\displaystyle T(t)x - x = \int_0^tT(s)Ax\,ds" /> となる。よって <InlineMath math="A \subset B" /> である。<InlineMath math="1 - A" /> は全射で、<InlineMath math="1 - B" /> は単射（Theorem 12.1-3）なので、<InlineMath math="D(A) = D(B)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">定理の使い方を、1つの例で見ます。応用では、条件 (2)(3) を確かめるために、方程式 <InlineMath math="(\lambda - A)u = f" /> を実際に解き、解のノルムを評価します。</p>

            <ContentBox type="example" title="Example 12.2-2 (ディリクレ・ラプラシアン)">
                <p><InlineMath math="L^2(0,1)" /> で <InlineMath math="A = d^2/dx^2" />、<InlineMath math="D(A) = \{u \in H^2 \mid u(0) = u(1) = 0\}" /> とする。<InlineMath math="(\lambda - A)u = f" /> はグリーン関数で一意に解け（Theorem 9.7-2、<InlineMath math="q = \lambda" />）、<InlineMath math="u" /> との内積をとると <InlineMath math="\lambda\|u\|^2 + \|u'\|^2 = \mathrm{Re}\,\langle f,u\rangle" /> なので <InlineMath math="\|u\| \le \|f\|/\lambda" /> である。よって <InlineMath math="A" /> は縮小半群（熱半群）を生成する。</p>
            </ContentBox>
            <p className="leading-relaxed">指数関数的な増大を許す場合は、尺度を変えれば同じ定理が使えます。</p>

            <ContentBox type="corollary" title="Corollary 12.2-1 (準縮小半群)">
                <p><InlineMath math="A" /> が <InlineMath math="\|T(t)\| \le e^{\omega t}" /> の <InlineMath math="C_0" />半群を生成することは、<InlineMath math="A" /> が稠密に定義された閉作用素で、<InlineMath math="\lambda > \omega" /> が <InlineMath math="\rho(A)" /> に属し <InlineMath math="\|(\lambda - A)^{-1}\| \le 1/(\lambda - \omega)" /> となることと同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="S(t) = e^{-\omega t}T(t)" /> は縮小半群で、生成作用素は <InlineMath math="A - \omega" /> である。<InlineMath math="A - \omega" /> に Theorem 12.2-1 を適用して書き直せばよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">応用として、有界な作用素を加える摂動を扱います。生成作用素に有界な作用素を加えても、レゾルベントの評価が少し悪くなるだけで、半群を生成する性質は保たれます。</p>

            <ContentBox type="example" title="Example 12.2-3 (有界摂動)">
                <p><InlineMath math="A" /> が縮小半群を生成し、<InlineMath math="B" /> が有界ならば、<InlineMath math="\lambda > \|B\|" /> で <InlineMath math="\lambda - A - B = (I - BR_\lambda)(\lambda - A)" /> は可逆で、逆のノルムは <InlineMath math="1/(\lambda - \|B\|)" /> 以下である。よって <InlineMath math="A + B" /> は <InlineMath math="\|T(t)\| \le e^{\|B\|t}" /> の半群を生成する。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="一般の場合">
                <p><InlineMath math="\|T(t)\| \le Me^{\omega t}" />（<InlineMath math="M > 1" />）の半群を生成する条件は、すべての <InlineMath math="n" /> とすべての <InlineMath math="\lambda > \omega" /> で <InlineMath math="\|(\lambda - A)^{-n}\| \le M/(\lambda - \omega)^n" /> となることです（フェラー＝宮寺＝フィリップスの定理）。同値なノルムに取り替えて <InlineMath math="M = 1" /> の場合に帰着させて証明します。ヒレと吉田耕作は、1948年に独立に縮小半群の場合を示しました。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§12.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>吉田近似 <InlineMath math="A_\lambda = \lambda AR_\lambda" /> は有界で、<InlineMath math="D(A)" /> 上で <InlineMath math="A" /> に収束する（Lemma 12.2-1）。</li>
                    <li>縮小半群の生成作用素は、レゾルベント評価 <InlineMath math="\|R_\lambda\| \le 1/\lambda" /> で特徴づけられる（Theorem 12.2-1）。</li>
                    <li>増大度 <InlineMath math="e^{\omega t}" /> の場合は、尺度変換で帰着できる（Corollary 12.2-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
