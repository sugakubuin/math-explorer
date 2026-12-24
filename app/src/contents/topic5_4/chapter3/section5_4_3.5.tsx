import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function BernsteinTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">平面全体で定義された関数 <InlineMath math="u" /> が、極小曲面方程式を満たすとき、そのグラフは平面に限るでしょうか。この問いに、1915 年に、ベルンシュタインが、肯定的に答えました。その後、この結果が、高次元でどこまで成り立つか、という問題は、50 年以上にわたって研究され、ド・ジョルジ、アルムグレン、シモンズらの仕事を経て、1969 年のボンビエリ＝ド・ジョルジ＝ジュスティによる反例で、次元 <InlineMath math="8" /> が境目であることが示されました。</p>

            <p className="leading-relaxed">この節では、3 次元ユークリッド空間の場合（<InlineMath math="n = 2" />）を、前の節までの道具を使って証明します。証明は、2 つの段階からなります。第 1 は、前の節のキャリブレーションの考えを使って、全平面上のグラフの面積が、半径 <InlineMath math="R" /> の球の中で <InlineMath math="2\pi R^2" /> 以下であることを示す、面積増大度の評価です。第 2 は、安定性（Corollary 3.2-1）から、対数型の試験関数を使って、第二基本形式が恒等的に <InlineMath math="0" /> であることを導く議論です。最後に、高次元への展望と、正則性理論との関係を述べます。以下、<InlineMath math="u \in C^2(\mathbb{R}^2)" /> は、極小曲面方程式 <InlineMath math="\mathrm{div}(\nabla u/W) = 0" />（<InlineMath math="W = \sqrt{1 + |\nabla u|^2}" />）を満たし、<InlineMath math="\Sigma = \{(x, y, u(x, y))\} \subset \mathbb{R}^3" /> はそのグラフ、<InlineMath math="\nu = (-\nabla u, 1)/W" /> は、上向き単位法ベクトルです。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">面積増大度の評価</h2>

            <p className="leading-relaxed">全平面上のグラフでは、<InlineMath math="z" /> 方向の平行移動で不変な、単位ベクトル場 <InlineMath math="N(x, y, z) = (-\nabla u(x, y), 1)/W(x, y)" /> が、<InlineMath math="\mathbb{R}^3" /> 全体で定義され、発散が <InlineMath math="0" /> です（Example 3.2-5）。グラフ上では、<InlineMath math="N = \nu" /> です。この性質を使って、面積を評価します。</p>

            <ContentBox type="lemma" title="Lemma 3.5-1 (面積増大度)">
                <p>極小曲面方程式を満たす <InlineMath math="u \in C^2(\mathbb{R}^2)" /> のグラフ <InlineMath math="\Sigma" /> と、原点を中心とする半径 <InlineMath math="R > 0" /> の球 <InlineMath math="B_R \subset \mathbb{R}^3" /> に対し、次が成り立つ。</p>
                <BlockMath math="\mathrm{Area}(\Sigma \cap B_R) \le 2\pi R^2" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>サードの定理により、ほとんどすべての <InlineMath math="R" /> で、球面 <InlineMath math="\partial B_R" /> と <InlineMath math="\Sigma" /> は横断的に交わるので、そのような <InlineMath math="R" /> で示せばよい（面積は <InlineMath math="R" /> について単調で、一般の <InlineMath math="R" /> は極限で得られる）。<InlineMath math="U^+ = \{z > u(x, y)\}" />、<InlineMath math="U^- = \{z < u(x, y)\}" /> とおき、<InlineMath math="S^\pm = \partial B_R \cap U^\pm" /> とする。<InlineMath math="\Sigma_R = \Sigma \cap B_R" /> とおく。</p>
                <p>領域 <InlineMath math="U^+ \cap B_R" /> の境界は、<InlineMath math="\Sigma_R \cup S^+" /> で、<InlineMath math="\Sigma_R" /> 上の外向き法線は <InlineMath math="-\nu" />（<InlineMath math="\nu" /> は <InlineMath math="U^+" /> の側を向く）、<InlineMath math="S^+" /> 上の外向き法線は <InlineMath math="x/R" /> である。<InlineMath math="\mathrm{div}\,N = 0" /> に発散定理を使うと、次を得る。</p>
                <BlockMath math="0 = \int_{U^+ \cap B_R}\mathrm{div}\,N = -\int_{\Sigma_R}\langle N, \nu\rangle\,dA + \int_{S^+}\Bigl\langle N, \frac{x}{R}\Bigr\rangle\,dA" />
                <p><InlineMath math="\Sigma_R" /> 上で <InlineMath math="N = \nu" /> なので、<InlineMath math="\langle N, \nu\rangle = 1" /> で、<InlineMath math="|N| = 1" /> より、<InlineMath math="\displaystyle \mathrm{Area}(\Sigma_R) = \displaystyle\int_{S^+}\langle N, x/R\rangle \le \mathrm{Area}(S^+)" /> である。領域 <InlineMath math="U^- \cap B_R" /> では、<InlineMath math="\Sigma_R" /> 上の外向き法線が <InlineMath math="+\nu" /> なので、同様に <InlineMath math="\displaystyle 0 = \displaystyle\int_{\Sigma_R}\langle N, \nu\rangle + \int_{S^-}\langle N, x/R\rangle" /> から、<InlineMath math="\displaystyle \mathrm{Area}(\Sigma_R) = -\displaystyle\int_{S^-}\langle N, x/R\rangle \le \mathrm{Area}(S^-)" /> を得る。2 つを足して、<InlineMath math="2\mathrm{Area}(\Sigma_R) \le \mathrm{Area}(S^+) + \mathrm{Area}(S^-) = \mathrm{Area}(\partial B_R) = 4\pi R^2" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">平面と、グラフではない曲面のカテノイドで、評価の大きさを確認しましょう。</p>

            <ContentBox type="example" title="Example 3.5-1 (平面とカテノイドの面積増大度)">
                <p>平面 <InlineMath math="u \equiv 0" /> では、<InlineMath math="\mathrm{Area}(\Sigma \cap B_R) = \pi R^2 \le 2\pi R^2" /> で、等号の半分である。</p>
                <p>カテノイドは、全平面上のグラフではない（2 枚の平面にほぼ重なる）が、Example 3.1-4 の数値により、<InlineMath math="\mathrm{Area}(\Sigma \cap B_R)/(\pi R^2)" /> は、<InlineMath math="R = 10" /> で <InlineMath math="1.875" />、<InlineMath math="R = 20" /> で <InlineMath math="1.948" /> と、<InlineMath math="2" /> に近づく。つまり、<InlineMath math="\mathrm{Area}(\Sigma \cap B_R) \approx 2\pi R^2" /> で、Lemma 3.5-1 の上界と同じ大きさになる。面積増大度が <InlineMath math="2\pi R^2" /> に近づくことは、グラフが 2 枚あること（上と下で <InlineMath math="\pi R^2" /> ずつ）に対応する。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">第二基本形式の消滅</h2>

            <p className="leading-relaxed">面積増大度の評価と、前の節の安定性から、第二基本形式が恒等的に <InlineMath math="0" /> であることを導きます。安定性の不等式 <InlineMath math="\int|A|^2f^2 \le \int|\nabla f|^2" /> に、対数型の試験関数 <InlineMath math="f" /> を代入します。対数関数は、<InlineMath math="R" /> から <InlineMath math="R^2" /> までの広い範囲にわたって、ゆっくりと減るので、勾配のエネルギーが小さくなります。</p>

            <ContentBox type="theorem" title="Theorem 3.5-1 (ベルンシュタインの定理)">
                <p><InlineMath math="u \in C^2(\mathbb{R}^2)" /> が、<InlineMath math="\mathbb{R}^2" /> 全体で極小曲面方程式を満たすならば、<InlineMath math="u" /> は、1 次関数（アフィン関数）<InlineMath math="u(x, y) = ax + by + c" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>グラフ <InlineMath math="\Sigma" /> は、Corollary 3.2-1 により安定で、正のヤコビ場 <InlineMath math="w = 1/W" /> をもつ。安定性の不等式は、Theorem 3.2-2 の証明のとおり、コンパクトな台をもつ、リプシッツ連続な関数 <InlineMath math="f" /> についても成り立つ（滑らかな関数で近似する）。したがって、次が成り立つ。</p>
                <BlockMath math="\int_\Sigma|A|^2f^2\,dA \le \int_\Sigma|\nabla f|^2\,dA" />
                <p><InlineMath math="\rho = |X|" />（原点からの距離、<InlineMath math="\Sigma" /> 上の関数）とし、<InlineMath math="R > 1" /> に対し、試験関数を次で定める。</p>
                <BlockMath math="\varphi_R = \begin{cases}1 & (\rho \le R) \\ 2 - \dfrac{\log\rho}{\log R} & (R \le \rho \le R^2) \\ 0 & (\rho \ge R^2)\end{cases}" />
                <p><InlineMath math="\Sigma" /> 上の勾配について <InlineMath math="|\nabla^\Sigma\rho| \le 1" /> なので、<InlineMath math="|\nabla\varphi_R| \le \dfrac{1}{\rho\log R}" />（<InlineMath math="R \le \rho \le R^2" />）である。したがって、次が成り立つ。</p>
                <BlockMath math="\int_\Sigma|\nabla\varphi_R|^2 \le \frac{1}{\log^2R}\int_{\Sigma \cap \{R \le \rho \le R^2\}}\frac{dA}{\rho^2}" />
                <p>区間 <InlineMath math="[R, R^2]" /> を、<InlineMath math="2^jR \le \rho \le 2^{j+1}R" />（<InlineMath math="j = 0, 1, \ldots, \lfloor\log_2R\rfloor" />）の、高々 <InlineMath math="\log_2R + 1" /> 個の層に分ける。各層で、<InlineMath math="\rho^{-2} \le (2^jR)^{-2}" /> と、Lemma 3.5-1 の <InlineMath math="\mathrm{Area}(\Sigma \cap B_{2^{j+1}R}) \le 2\pi(2^{j+1}R)^2" /> から、層の積分は <InlineMath math="\dfrac{2\pi(2^{j+1}R)^2}{(2^jR)^2} = 8\pi" /> 以下である。したがって、次を得る。</p>
                <BlockMath math="\int_\Sigma|\nabla\varphi_R|^2 \le \frac{8\pi(\log_2R + 1)}{\log^2R} \xrightarrow{R \to \infty} 0" />
                <p>安定性の不等式に <InlineMath math="f = \varphi_R" /> を代入すると、<InlineMath math="\displaystyle\int_{\Sigma \cap B_R}|A|^2 \le \int|A|^2\varphi_R^2 \le \int|\nabla\varphi_R|^2 \to 0" /> である。<InlineMath math="R \to \infty" /> とすると、<InlineMath math="\displaystyle\int_\Sigma|A|^2 = 0" /> で、<InlineMath math="|A| \equiv 0" /> である。</p>
                <p><InlineMath math="|A| = 0" /> なら、<InlineMath math="\partial_i\nu = -h_i^ke_k = 0" /> で、<InlineMath math="\nu" /> は定ベクトルである。<InlineMath math="\Sigma" /> は連結（<InlineMath math="\mathbb{R}^2" /> 上のグラフ）なので、<InlineMath math="\langle X, \nu\rangle" /> は定数で、<InlineMath math="\Sigma" /> は平面である。グラフが平面なので、<InlineMath math="u" /> はアフィン関数である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">証明の数値的な様子を、見てみましょう。</p>

            <ContentBox type="example" title="Example 3.5-2 (対数カットオフの評価)">
                <p>Theorem 3.5-1 の証明の評価 <InlineMath math="\displaystyle\int|\nabla\varphi_R|^2 \le \frac{8\pi(\log_2R + 1)}{\log^2R}" /> は、次の値になる。</p>
                <BlockMath math="R = 10^3:\ 5.776,\quad R = 10^6:\ 2.756,\quad R = 10^{12}:\ 1.345" />
                <p>値は、<InlineMath math="R" /> が大きいほど小さくなるが、<InlineMath math="1/\log R" /> の速さでしか <InlineMath math="0" /> に近づかない。これが、関数 <InlineMath math="\log\rho" /> を使う理由である。たとえば、<InlineMath math="[R, 2R]" /> の 1 層だけで <InlineMath math="1" /> から <InlineMath math="0" /> に落とす試験関数では、<InlineMath math="|\nabla f| \le 1/R" /> で、面積が <InlineMath math="\le 8\pi R^2" /> なので、勾配のエネルギーは <InlineMath math="8\pi" /> 以下にしか評価できず、<InlineMath math="0" /> に近づかない。層を <InlineMath math="\log R" /> 個重ねて、傾きを <InlineMath math="1/\log R" /> に下げたことで、エネルギーが小さくなる。</p>
            </ContentBox>

            <p className="leading-relaxed">定理の仮定が、本質的に必要であることを、シェルクの曲面で確認します。</p>

            <ContentBox type="example" title="Example 3.5-3 (定義域が全平面でない場合)">
                <p>シェルクの曲面 <InlineMath math="u = \log\cos y - \log\cos x" />（<InlineMath math="|x|, |y| < \pi/2" />、Example 3.2-3）は、極小曲面方程式を満たすが、アフィン関数ではない。これは、定義域が全平面でなく、正方形 <InlineMath math="(-\pi/2, \pi/2)^2" /> に限られ、境界の近くで <InlineMath math="|u| \to \infty" /> となるからである。実際に、<InlineMath math="x \to \pm\pi/2" /> で <InlineMath math="u \to +\infty" />、<InlineMath math="y \to \pm\pi/2" /> で <InlineMath math="u \to -\infty" /> である。全平面上に延長できず、Lemma 3.5-1 の仮定を満たさない。</p>
            </ContentBox>

            <p className="leading-relaxed">高次元でのベルンシュタインの問題は、次元によって答えが分かれます。</p>

            <ContentBox type="remark" title="高次元のベルンシュタイン問題と正則性理論">
                <p><InlineMath math="\mathbb{R}^{n+1}" /> の、全空間上のグラフについて、ベルンシュタインの定理が成り立つかどうかは、次元 <InlineMath math="n" /> で決まります。ド・ジョルジ（1965）が <InlineMath math="n = 3" />（<InlineMath math="\mathbb{R}^4" />）を、アルムグレン（1966）が <InlineMath math="n = 4" /> を、シモンズ（1968）が <InlineMath math="n \le 7" /> を示しました。証明は、無限遠での拡大の極限として現れる錐の分類と、錐の安定性の解析（シモンズの不等式）に基づきます。一方、ボンビエリ＝ド・ジョルジ＝ジュスティ（1969）は、<InlineMath math="n \ge 8" /> で、アフィン関数でない、全空間上の極小グラフを構成しました。</p>
                <p>証明の背景には、正則性理論があります。面積最小の超曲面（Theorem 3.4-2 の最小解）は、次元 <InlineMath math="n \le 6" /> で、特異点をもたず滑らかです。次元 <InlineMath math="n = 7" />（<InlineMath math="\mathbb{R}^8" />）で、シモンズ錐が、孤立した特異点をもつ最初の例です。アラードの正則性定理（密度が <InlineMath math="1" /> に近い点では、<InlineMath math="C^{1,\alpha}" /> 級の曲面である）と、拡大による「錐への収束」の議論を合わせると、特異点集合の次元が <InlineMath math="n - 7" /> 以下であることが導かれます。</p>
                <p>勾配の大きさに制限をつけると、全空間でも成り立ちます。モーザー（1961）は、<InlineMath math="|\nabla u|" /> が有界な、全空間上の極小グラフが、次元によらずアフィン関数であることを示しました。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、3 次元ユークリッド空間でのベルンシュタインの定理を、面積増大度の評価（キャリブレーション）と安定性から証明しました。</p>

            <ContentBox type="note" title="§3.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>全平面上の極小グラフ <InlineMath math="\Sigma" /> は、発散が <InlineMath math="0" /> の単位ベクトル場 <InlineMath math="N" /> を使って、<InlineMath math="\mathrm{Area}(\Sigma \cap B_R) \le 2\pi R^2" /> をみたす。</li>
                    <li>極小グラフは安定で、対数型の試験関数 <InlineMath math="\varphi_R" /> に対し、<InlineMath math="\int|\nabla\varphi_R|^2 \le 8\pi(\log_2R + 1)/\log^2R \to 0" /> なので、<InlineMath math="|A| \equiv 0" /> である。</li>
                    <li>したがって、<InlineMath math="\mathbb{R}^2" /> 全体で極小曲面方程式を満たす関数は、アフィン関数に限る（ベルンシュタインの定理）。</li>
                    <li>全空間上の極小グラフは、<InlineMath math="n \le 7" /> でアフィン関数に限り（ド・ジョルジ、アルムグレン、シモンズ）、<InlineMath math="n \ge 8" /> では反例がある（ボンビエリ＝ド・ジョルジ＝ジュスティ）。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
