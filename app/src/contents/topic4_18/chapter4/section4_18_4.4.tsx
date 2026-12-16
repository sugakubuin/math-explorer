import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig41814 } from '../figures/Figures';

export default function AzumaAndMcDiarmid() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">ヘフディングの不等式は和についての不等式でした。しかし、実際に調べたい量は和とは限りません。ランダムなグラフの彩色に必要な色の数や、荷物を箱に詰めるときに必要な箱の数は、入力の複雑な関数です。</p>

            <p className="leading-relaxed">それでも、入力を1つ変えたときの変化が小さければ、値は平均の近くに集中します。これを示すには、入力を1つずつ明らかにしていくドゥーブのマルチンゲールを考え、その増分に指数型の評価を適用します。この節では、そのための不等式を2段階で証明します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">アズマ＝ヘフディングの不等式</h2>

            <p className="leading-relaxed">増分の範囲が、過去の情報で決まる区間に入っていれば十分です。区間の位置はランダムでも、幅が一定以下であれば評価できます。</p>

            <ContentBox type="theorem" title="Theorem 4.4-1 (アズマ＝ヘフディングの不等式)">
                <p><InlineMath math="(M_k)" /> をマルチンゲールとし、<InlineMath math="D_k = M_k - M_{k-1}" /> とする。<InlineMath math="\mathcal{F}_{k-1}" />-可測な <InlineMath math="A_k" /> と定数 <InlineMath math="c_k" /> で <InlineMath math="A_k \leq D_k \leq A_k + c_k" /> となるならば、<InlineMath math="t > 0" /> で次が成り立つ。</p>
                <BlockMath math="P(M_n - M_0 \geq t) \leq \exp\Big( - \frac{2 t^2}{\sum_{k \leq n} c_k^2} \Big)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="E[D_k \mid \mathcal{F}_{k-1}] = 0" /> である。指数関数の凸性より、<InlineMath math="A_k \leq x \leq A_k + c_k" /> で</p>
                <BlockMath math="e^{\lambda x} \leq \frac{A_k + c_k - x}{c_k} e^{\lambda A_k} + \frac{x - A_k}{c_k} e^{\lambda (A_k + c_k)}" />
                <p className="mt-2">となる。<InlineMath math="x = D_k" /> を代入して条件付き期待値をとると、右辺の <InlineMath math="x" /> は <InlineMath math="0" /> に置き換わる。この値は、2点 <InlineMath math="A_k" />、<InlineMath math="A_k + c_k" /> をとる平均 <InlineMath math="0" /> の変数のモーメント母関数だから、Lemma 4.1-1 より <InlineMath math="e^{\lambda^2 c_k^2 / 8}" /> 以下である。</p>
                <p className="mt-2">タワー性と取り出し性より、<InlineMath math="E[e^{\lambda (M_n - M_0)}]" /> は <InlineMath math="k" /> を1つずつ減らして <InlineMath math="\displaystyle e^{\lambda^2 \sum c_k^2 / 8}" /> 以下になる。<InlineMath math="\displaystyle \lambda = 4t / \sum c_k^2" /> とすれば結論を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">増分の大きさが過去の結果に依存しても、幅が抑えられていれば定理が使えます。</p>

            <ContentBox type="example" title="Example 4.4-1 (過去に依存する賭け)">
                <p>公平な硬貨の賭けで、<InlineMath math="k" /> 回目の賭け金を過去の結果に応じて <InlineMath math="0" /> 以上 <InlineMath math="1" /> 以下の <InlineMath math="H_k" /> とする。所持金はマルチンゲールで、<InlineMath math="D_k = \pm H_k" /> である。<InlineMath math="|D_k| \leq 1" /> なので <InlineMath math="c_k = 2" /> ととれ、<InlineMath math="100" /> 回後の利益が <InlineMath math="30" /> 以上である確率は <InlineMath math="e^{-4.5} \approx 0.011" /> 以下である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">マクディアーミッドの不等式</h2>

            <p className="leading-relaxed">次に、独立な変数の関数に適用します。条件は、1つの入力を変えたときの値の変化です。</p>

            <ContentBox type="definition" title="Definition 4.4-1 (有界差分性)">
                <p><InlineMath math="n" /> 変数の可測関数 <InlineMath math="f" /> が、定数 <InlineMath math="c_1, \ldots, c_n" /> について、<InlineMath math="i" /> 番目の座標だけが異なる任意の2点 <InlineMath math="x" />、<InlineMath math="x'" /> で</p>
                <BlockMath math="|f(x) - f(x')| \leq c_i" />
                <p className="mt-2">を満たすとき、<b>有界差分性</b>（bounded differences property）をもつという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.4-2 (経験分布の最大誤差)">
                <p>標本 <InlineMath math="x_1, \ldots, x_n" /> の経験分布関数を <InlineMath math="F_n" /> とし、<InlineMath math="\displaystyle f = \sup_t |F_n(t) - F(t)|" /> とする。1つの標本を変えると、各 <InlineMath math="t" /> で <InlineMath math="F_n(t)" /> の変化は <InlineMath math="1/n" /> 以下である。よって <InlineMath math="f" /> は <InlineMath math="c_i = 1/n" /> の有界差分性をもつ。</p>
            </ContentBox>

            <p className="leading-relaxed">有界差分性があれば、ドゥーブのマルチンゲールの増分の幅が抑えられます。これが次の定理です。</p>

            <ContentBox type="theorem" title="Theorem 4.4-2 (マクディアーミッドの不等式)">
                <p><InlineMath math="X_1, \ldots, X_n" /> を独立とし、<InlineMath math="f" /> が有界差分性をもつとする。<InlineMath math="Z = f(X_1, \ldots, X_n)" /> について次が成り立つ。</p>
                <BlockMath math="P(Z - EZ \geq t) \leq \exp\Big( - \frac{2 t^2}{\sum_i c_i^2} \Big)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="M_k = E[Z \mid X_1, \ldots, X_k]" /> はマルチンゲールで、<InlineMath math="M_0 = EZ" />、<InlineMath math="M_n = Z" /> である。独立性とフビニの定理より、<InlineMath math="M_k = g_k(X_1, \ldots, X_k)" />、ただし <InlineMath math="g_k(x_1, \ldots, x_k) = E f(x_1, \ldots, x_k, X_{k+1}, \ldots, X_n)" /> と書ける。</p>
                <p className="mt-2"><InlineMath math="x" /> を <InlineMath math="X_k" /> の分布について動かしたときの <InlineMath math="g_k(X_1, \ldots, X_{k-1}, x)" /> の本質的下限を <InlineMath math="\ell_k" /> とする。有界差分性より、その本質的上限は <InlineMath math="\ell_k + c_k" /> 以下である。よって <InlineMath math="A_k = \ell_k - M_{k-1}" /> とおくと、<InlineMath math="A_k \leq M_k - M_{k-1} \leq A_k + c_k" /> である。Theorem 4.4-1 より結論を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 4.4-1" caption={<>入力を1つずつ明らかにすると、予測値は木の枝をたどって動き、最後に実際の値になる。</>}>
                <Fig41814 />
            </Figure>

            <ContentBox type="example" title="Example 4.4-3 (空の箱の数)">
                <p><InlineMath math="m" /> 個の玉を独立に一様に <InlineMath math="N" /> 個の箱に入れ、<InlineMath math="Z" /> を空の箱の数とする。1つの玉の行き先を変えると <InlineMath math="Z" /> の変化は <InlineMath math="1" /> 以下だから、<InlineMath math="c_i = 1" /> である。<InlineMath math="Z - EZ" /> の絶対値が <InlineMath math="t" /> 以上になる確率は <InlineMath math="2 e^{-2t^2/m}" /> 以下である。<InlineMath math="EZ = N (1 - 1/N)^m" /> と合わせると、<InlineMath math="Z" /> の大きさがわかる。</p>
            </ContentBox>

            <p className="leading-relaxed">定理を使うと、期待値を計算できなくても、値が期待値の近くにあることがわかります。</p>

            <ContentBox type="corollary" title="Corollary 4.4-1 (経験分布の一様誤差)">
                <p>経験分布関数の最大誤差 <InlineMath math="\displaystyle D_n = \sup_t |F_n(t) - F(t)|" /> について、次が成り立つ。</p>
                <BlockMath math="P(D_n - E D_n \geq \varepsilon) \leq e^{-2 n \varepsilon^2}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Example 4.4-2 より <InlineMath math="c_i = 1/n" /> だから、<InlineMath math="\displaystyle \sum c_i^2 = 1/n" /> である。Theorem 4.4-2 を適用する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理を系の形で使うと、統計学でよく現れる量の揺らぎがわかります。必要な標本数を見積もってみます。</p>

            <ContentBox type="example" title="Example 4.4-4 (必要な標本数)">
                <p><InlineMath math="n = 5000" />、<InlineMath math="\varepsilon = 0.02" /> とすると <InlineMath math="e^{-2 n \varepsilon^2} = e^{-4} \approx 0.018" /> である。どんな分布でも、最大誤差がその期待値より <InlineMath math="0.02" /> 以上大きくなる確率は <InlineMath math="2" /> パーセント未満である。</p>
            </ContentBox>

            <p className="leading-relaxed">この方法でわかることと、わからないことを整理します。</p>

            <ContentBox type="remark" title="期待値の評価は別の問題">
                <p>有界差分の方法は、値が平均の近くに集まることを示しますが、平均そのものの大きさは教えてくれません。平均の評価には、対称化や組合せ論的な議論が別に必要です。2つを分けて考えることは、高次元の確率の研究でよく使われる方針です。</p>
            </ContentBox>

            <p className="leading-relaxed">有界差分の方法の強みは、関数の式が複雑でも、入力を1つ変えたときの影響だけを調べればよいことです。組合せ最適化の値のように、式で書けない量にも使えます。</p>

            <ContentBox type="note" title="§4.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>増分が有界なマルチンゲールは、指数型に集中する。</li>
                    <li>有界差分をもつ独立変数の関数は、期待値のまわりに集中する。</li>
                    <li>証明の鍵は、入力を1つずつ明らかにするマルチンゲールである。</li>
                </ul>
            </ContentBox>

            <p className="leading-relaxed">有界差分の条件は、正規分布のような有界でない入力には使えません。次の節では、正規分布に固有の集中現象を調べます。</p>
        </section>
    );
}
