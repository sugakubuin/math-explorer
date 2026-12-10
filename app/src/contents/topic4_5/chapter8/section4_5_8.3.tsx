import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ProximalExamples() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">近接作用素が簡単な式で計算できることが、分割アルゴリズムが実用になる理由です。代表的な例をまとめます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">分離できる関数</h2>
            <p className="leading-relaxed">成分ごとの和は、成分ごとに解けます。</p>

            <ContentBox type="proposition" title="Proposition 8.3-1 (分離和と平行移動)">
                <p>(1) <InlineMath math="\displaystyle f(x) = \sum_i f_i(x_i)" />（<InlineMath math="f_i \in \Gamma_0(\mathbb{R})" />）ならば、近接作用素は成分ごとの <InlineMath math="\mathrm{prox}_{\gamma f_i}(x_i)" /> である。</p>
                <p>(2) <InlineMath math="g(x) = f(x - a)" /> ならば、次が成り立つ。</p>
                <BlockMath math="\mathrm{prox}_{\gamma g}(x) = a + \mathrm{prox}_{\gamma f}(x - a)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 目的関数が、成分ごとの関数の和に分かれる。(2) <InlineMath math="u = a + w" /> とおくと、<InlineMath math="w" /> についての最小化は <InlineMath math="x - a" /> の近接点の定義になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">成分ごとの計算の代表例が、L1ノルムです。</p>

            <ContentBox type="example" title="Example 8.3-1 (L1ノルム：ソフトしきい値処理)">
                <p><InlineMath math="f(x) = \lambda\|x\|_1" /> では、Example 4.5-2 と Proposition 8.3-1 より、第 <InlineMath math="i" /> 成分は</p>
                <BlockMath math="\mathrm{sgn}(x_i)\max(|x_i| - \gamma\lambda,\ 0)" />
                <p>となる。これを<b>ソフトしきい値処理（soft thresholding）</b>という。小さい成分は正確に <InlineMath math="0" /> になる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">指示関数と2次関数</h2>
            <p className="leading-relaxed">指示関数の近接作用素は射影です。よく使う射影を挙げます。</p>

            <ContentBox type="example" title="Example 8.3-2 (射影の公式)">
                <p>非負象限では <InlineMath math="\max(x,0)" />、箱 <InlineMath math="[l,u]" /> では <InlineMath math="\min(\max(x,l),u)" /> である。アフィン集合 <InlineMath math="\{x \mid Ax = b\}" />（<InlineMath math="A" /> の行は1次独立）では</p>
                <BlockMath math="x - A^\top(AA^\top)^{-1}(Ax - b)" />
                <p>である。この点は制約を満たし、<InlineMath math="x" /> との差は <InlineMath math="\mathrm{Ker}\,A" /> に直交する。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 8.3-3 (2次関数)">
                <p><InlineMath math="Q" /> を半正定値対称とし、<InlineMath math="f(x) = \langle Qx,x\rangle/2 + \langle b,x\rangle" /> とする。最小点の条件 <InlineMath math="Qp + b + (p - x)/\gamma = 0" /> より</p>
                <BlockMath math="\mathrm{prox}_{\gamma f}(x) = (I + \gamma Q)^{-1}(x - \gamma b)" />
                <p>である。<InlineMath math="I + \gamma Q" /> は正定値なので、つねに解ける。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ノルムの近接作用素</h2>
            <p className="leading-relaxed">分解定理を使うと、尖った関数の近接作用素も射影から求まります。</p>

            <ContentBox type="proposition" title="Proposition 8.3-2 (ノルムの近接作用素)">
                <p>ノルム <InlineMath math="\nu" /> の双対ノルムの単位球を <InlineMath math="B^*" /> とすると、次が成り立つ。</p>
                <BlockMath math="\mathrm{prox}_{\gamma\nu}(x) = x - \gamma P_{B^*}(x/\gamma)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Proposition 5.2-1 より <InlineMath math="\nu^* = \delta_{B^*}" /> である。指示関数の近接作用素は射影なので、Theorem 8.2-1 から従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">ユークリッドノルムの場合を具体的に書きます。</p>

            <ContentBox type="example" title="Example 8.3-4 (ブロックしきい値処理)">
                <p>ユークリッドノルムでは <InlineMath math="B^*" /> は単位球なので</p>
                <BlockMath math="\mathrm{prox}_{\gamma\|\cdot\|}(x) = \Bigl(1 - \frac{\gamma}{\max(\|x\|, \gamma)}\Bigr)x" />
                <p>となる。<InlineMath math="\|x\| \le \gamma" /> ならばベクトル全体が <InlineMath math="0" /> になる。変数の組をまとめて選ぶグループ正則化で使われる。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="行列の場合">
                <p>行列の特異値の和（核ノルム）の近接作用素は、特異値にソフトしきい値処理を行うことで得られます。低ランク行列の復元や、推薦システムの行列補完で中心的な役割を果たします。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§8.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>分離できる関数の近接作用素は成分ごとに計算できる（Proposition 8.3-1）。</li>
                    <li>L1ノルムはソフトしきい値処理、指示関数は射影になる（Example 8.3-1、Example 8.3-2）。</li>
                    <li>ノルムの近接作用素は、双対ノルムの球への射影から得られる（Proposition 8.3-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
