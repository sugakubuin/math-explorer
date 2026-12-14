import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function LinearSystems() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">極の位置と位数の上限を指定すると、そのような有理型関数の全体は有限次元の線形空間になります。この次元を計算することが、この章の中心問題です。</p>

            <p className="leading-relaxed">定義、基本的な性質、次元の増え方、射影空間との関係の順に調べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">零点と極を完全に指定するのではなく、極の位数の上限だけを決めると、条件を満たす関数は足しても条件を満たします。そのため、線形代数の道具が使えるようになります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">空間 L(D)</h2>
            <p className="leading-relaxed">除数 <InlineMath math="\displaystyle D = \sum n_pp" /> のすべての係数が非負のとき <InlineMath math="D \ge 0" /> と書き、<b>有効除数（effective divisor）</b>といいます。</p>

            <ContentBox type="definition" title={<span>Definition 9.2-1 (空間 <InlineMath math="L(D)" />)</span>}>
                <p>除数 <InlineMath math="D" /> に対し</p>
                <BlockMath math="L(D) = \{f \in \mathcal{M}(X) : (f) + D \ge 0\} \cup \{0\}" />
                <p>と定め、その次元を <InlineMath math="\ell(D) = \dim_{\mathbb{C}}L(D)" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 9.2-1 (球面の場合)">
                <p><InlineMath math="\hat{\mathbb{C}}" /> で <InlineMath math="D = n\cdot[\infty]" />（<InlineMath math="n \ge 0" />）とすると、<InlineMath math="L(D)" /> は <InlineMath math="\infty" /> にだけ位数 <InlineMath math="n" /> 以下の極をもつ関数、つまり次数 <InlineMath math="n" /> 以下の多項式の空間で、<InlineMath math="\ell(D) = n + 1" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed"><InlineMath math="n_p > 0" /> は <InlineMath math="p" /> で位数 <InlineMath math="n_p" /> までの極を許すこと、<InlineMath math="n_p < 0" /> は <InlineMath math="-n_p" /> 位以上の零点を要求することを意味します。位数の性質から <InlineMath math="L(D)" /> は線形空間です。</p>

            <ContentBox type="proposition" title="Proposition 9.2-1 (基本性質)">
                <p>(1) <InlineMath math="L(0)" /> は定数全体で、次が成り立つ。</p>
                <BlockMath math="\ell(0) = 1" />
                <p>(2) <InlineMath math="\deg D < 0" /> ならば</p>
                <BlockMath math="\ell(D) = 0" />
                <p>である。</p>
                <p>(3) <InlineMath math="D \sim E" /> ならば</p>
                <BlockMath math="\ell(D) = \ell(E)" />
                <p>である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="(f) \ge 0" /> は正則性を意味し、Theorem 3.3-1 より定数である。</p>
                <p>(2) <InlineMath math="f \ne 0" /> が <InlineMath math="L(D)" /> に属すれば、<InlineMath math="(f) + D \ge 0" /> の次数をとると Theorem 9.1-1 より <InlineMath math="\deg D \ge 0" /> となる。</p>
                <p>(3) <InlineMath math="D - E = (g)" /> とすると、<InlineMath math="f \mapsto fg" /> が同型 <InlineMath math="L(D) \to L(E)" /> を与える。実際 <InlineMath math="(fg) + E = (f) + D" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">定義と基本的な性質がわかりました。次元を直接求めるのは難しいので、除数を1点ずつ大きくして、次元がどう増えるかを追います。</p>

            <p className="leading-relaxed">次に、除数を1点増やしたときの次元の変化を調べます。</p>

            <ContentBox type="theorem" title="Theorem 9.2-1 (次元の増え方)">
                <p>任意の除数 <InlineMath math="D" /> と点 <InlineMath math="p" /> に対して次が成り立つ。</p>
                <BlockMath math="\ell(D) \le \ell(D + p) \le \ell(D) + 1" />
                <p>とくに <InlineMath math="\deg D \ge 0" /> ならば</p>
                <BlockMath math="\ell(D) \le \deg D + 1" />
                <p>で、<InlineMath math="\ell(D)" /> は常に有限である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="L(D) \subset L(D+p)" /> は明らかである。<InlineMath math="D" /> の <InlineMath math="p" /> での係数を <InlineMath math="n" /> とし、局所座標 <InlineMath math="z" /> をとる。<InlineMath math="f \in L(D+p)" /> の展開の <InlineMath math="z^{-n-1}" /> の係数を対応させる線形写像の核は <InlineMath math="L(D)" /> である。値は1次元なので次元は高々1増える。</p>
                <p><InlineMath math="\deg D = d \ge 0" /> のとき、<InlineMath math="D" /> から点を1つずつ <InlineMath math="d+1" /> 回引いて次数 <InlineMath math="-1" /> の除数にする。そこでは <InlineMath math="\ell = 0" />（Proposition 9.2-1 (2)）で、戻るごとに高々1増えるので <InlineMath math="\ell(D) \le d+1" /> である。<InlineMath math="d < 0" /> では <InlineMath math="0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">上限の等号は球面で実現されます。逆に、等号が起こるのは球面に限ることも示せます。</p>

            <ContentBox type="corollary" title="Corollary 9.2-1 (等号と球面)">
                <p>ある <InlineMath math="\deg D \ge 1" /> の有効除数 <InlineMath math="D" /> で <InlineMath math="\ell(D) = \deg D + 1" /> ならば、</p>
                <BlockMath math="X \cong \hat{\mathbb{C}}" />
                <p>である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="p" /> を <InlineMath math="D" /> に含まれる点とする。<InlineMath math="D" /> から <InlineMath math="p" /> 以外の点を順に引くと、<InlineMath math="\ell" /> は1回に高々1しか減らないので <InlineMath math="\ell(p) = 2" /> である。したがって定数でない <InlineMath math="f \in L(p)" /> があり、<InlineMath math="p" /> に1位の極を1つだけもつ。Theorem 3.5-2 より <InlineMath math="f" /> は次数 <InlineMath math="1" /> で双正則である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">関数の空間を、除数の言葉で言い直しておきます。幾何学的には、この形の方が扱いやすい場面があります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">完備線形系</h2>
            <p className="leading-relaxed">関数 <InlineMath math="f \in L(D)" /> は、<InlineMath math="D" /> に線形同値な有効除数 <InlineMath math="(f) + D" /> を定めます。</p>

            <ContentBox type="definition" title="Definition 9.2-2 (完備線形系)">
                <p><InlineMath math="D" /> に線形同値な有効除数の全体</p>
                <BlockMath math="|D| = \{E \ge 0 : E \sim D\}" />
                <p>を <InlineMath math="D" /> の<b>完備線形系（complete linear system）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 9.2-2 (射影空間)">
                <p><InlineMath math="f" /> と <InlineMath math="cf" />（<InlineMath math="c \ne 0" />）は同じ除数を与え、逆に <InlineMath math="(f) = (g)" /> なら <InlineMath math="g = cf" /> である。よって <InlineMath math="|D|" /> は射影空間 <InlineMath math="\mathbb{P}(L(D))" /> と1対1に対応し、その次元は <InlineMath math="\ell(D) - 1" /> である。球面の <InlineMath math="|n\cdot[\infty]|" /> は、<InlineMath math="n" /> 点の組の全体である。</p>
            </ContentBox>
            <p className="leading-relaxed">線形系は、<InlineMath math="X" /> を射影空間に写す写像を定めます。この話題は §9.5 で扱います。</p>

            <ContentBox type="example" title="Example 9.2-3 (トーラスの小さい次数)">
                <p><InlineMath math="X = \mathbb{C}/\Lambda" /> では <InlineMath math="\ell(p) = 1" /> である。Corollary 9.2-1 より <InlineMath math="\ell(p) = 2" /> にはならない。次数 <InlineMath math="2" /> の <InlineMath math="2p" /> では <InlineMath math="\ell(2p) = 2" /> となる。これは §9.4 のリーマン＝ロッホの定理で示す（Example 9.4-1）。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="線形条件の数え上げ">
                <p><InlineMath math="L(D)" /> の次元を見積もる素朴な考え方はこうです。次数 <InlineMath math="d" /> の有効除数なら、極の主要部は全部で <InlineMath math="d" /> 個の係数をもつので、定数と合わせて <InlineMath math="d + 1" /> 次元まで考えられます。しかし主要部を勝手に指定しても、それをもつ大域的な関数があるとは限りません。何個の条件が課されるかを数えるのが、リーマン＝ロッホの定理です。</p>
            </ContentBox>
            <p className="leading-relaxed">除数が定める関数の空間は有限次元であり、その次元が面の幾何を反映します。次元を正確に求めるには、微分形式が必要になります。</p>

            <ContentBox type="note" title="§9.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="L(D)" /> は極と零点を <InlineMath math="D" /> で制限した関数の空間である（Definition 9.2-1）。</li>
                    <li>次数が負なら <InlineMath math="0" />、線形同値なら次元は等しい（Proposition 9.2-1）。</li>
                    <li>1点増やすと次元は高々1増え、<InlineMath math="\ell(D) \le \deg D + 1" /> である（Theorem 9.2-1）。</li>
                    <li>完備線形系は <InlineMath math="\mathbb{P}(L(D))" /> に対応する（Definition 9.2-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
