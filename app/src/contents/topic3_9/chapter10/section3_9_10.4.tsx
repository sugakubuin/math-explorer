import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function NoetherianModules() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                第 9 章ではイデアルの昇鎖条件からネーター環を定義しました。同じ条件を加群の部分加群に課したものがネーター加群です。この節では、ネーター環上の有限生成加群がネーター加群であること、したがってその部分加群が再び有限生成であることを示します。これは第 11 章で表示行列を考えるための土台になります。<InlineMath math="R" /> は環とします。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ネーター加群</h2>

            <p className="leading-relaxed">
                イデアルを部分加群に置き換えて、昇鎖条件を述べます。
            </p>

            <ContentBox type="definition" title="Definition 10.4-1 (ネーター加群)">
                <p><InlineMath math="R" />-加群 <InlineMath math="M" /> の部分加群の増大列 <InlineMath math="M_1 \subset M_2 \subset \cdots" /> が常にある番号から先で一定になるとき、<InlineMath math="M" /> を<b>ネーター加群</b>（Noetherian module）という。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 10.4-1 (<InlineMath math="\mathbb{Z}" /> と <InlineMath math="\mathbb{Q}" />)</span>}>
                <p>(1) <InlineMath math="\mathbb{Z}" />-加群 <InlineMath math="\mathbb{Z}" /> の部分加群は <InlineMath math="\mathbb{Z}" /> のイデアルであり、<InlineMath math="\mathbb{Z}" /> は PID なので昇鎖条件を満たす（Proposition 9.1-2）。よって <InlineMath math="\mathbb{Z}" /> はネーター <InlineMath math="\mathbb{Z}" />-加群である。</p>
                <p className="mt-2">(2) <InlineMath math="\mathbb{Z}" />-加群 <InlineMath math="\mathbb{Q}" /> では、部分加群の列</p>
                <BlockMath math="\tfrac{1}{2}\mathbb{Z} \subset \tfrac{1}{4}\mathbb{Z} \subset \tfrac{1}{8}\mathbb{Z} \subset \cdots" />
                <p>は増大列で、<InlineMath math="1/2^{n+1} \in \frac{1}{2^{n+1}}\mathbb{Z}" /> は <InlineMath math="\frac{1}{2^n}\mathbb{Z}" /> に属さない（<InlineMath math="2^n \cdot (1/2^{n+1}) = 1/2" /> は整数でない）ので、各段で真に増大する。よって <InlineMath math="\mathbb{Q}" /> はネーター <InlineMath math="\mathbb{Z}" />-加群でない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ネーター環の場合と同じく、昇鎖条件は部分加群の有限生成性と同値です。
            </p>

            <ContentBox type="proposition" title="Proposition 10.4-1 (ネーター加群の特徴づけ)">
                <p><InlineMath math="R" />-加群 <InlineMath math="M" /> がネーター加群であることと、<InlineMath math="M" /> のすべての部分加群が有限生成であることは同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 9.2-1 の (1) と (2) の同値の証明で、イデアルを部分加群に、<InlineMath math="(a_1, \ldots, a_k)" /> を <InlineMath math="Ra_1 + \cdots + Ra_k" /> に置き換えればよい。すなわち、すべての部分加群が有限生成なら、増大列の和集合 <InlineMath math="\displaystyle \bigcup_n M_n" /> は部分加群でその有限個の生成元がある <InlineMath math="M_N" /> に含まれるので、列は <InlineMath math="N" /> で停止する。逆に有限生成でない部分加群 <InlineMath math="N" /> があれば、<InlineMath math="a_{k+1} \in N \setminus (Ra_1 + \cdots + Ra_k)" /> を順に選んで停止しない列が作れる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="\mathbb{Z}^2" /> は次の小節の結果によりネーター加群なので、その部分加群は有限生成です。実際に生成元を求めてみます。
            </p>

            <ContentBox type="example" title={<span>Example 10.4-2 (<InlineMath math="\mathbb{Z}^2" /> の部分加群の生成元)</span>}>
                <p><InlineMath math="N = \{(a, b) \in \mathbb{Z}^2 \mid a + b \text{ は偶数}\}" /> は部分加群である。<InlineMath math="(2, 0), (1, 1) \in N" /> であり、<InlineMath math="(a, b) \in N" /> なら <InlineMath math="a - b = (a + b) - 2b" /> も偶数なので</p>
                <BlockMath math="(a, b) = \frac{a - b}{2}(2, 0) + b(1, 1)" />
                <p>と整数係数で書ける。よって <InlineMath math="N = \mathbb{Z}(2, 0) + \mathbb{Z}(1, 1)" /> である。この 2 元は一次独立なので、<InlineMath math="N" /> は階数 2 の自由加群でもある。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ネーター環上の有限生成加群</h2>

            <p className="leading-relaxed">
                ネーター性は、部分加群と商加群に分けて調べることができます。
            </p>

            <ContentBox type="proposition" title="Proposition 10.4-2 (部分加群と商加群のネーター性)">
                <p><InlineMath math="N" /> を <InlineMath math="R" />-加群 <InlineMath math="M" /> の部分加群とする。<InlineMath math="M" /> がネーター加群であることと、<InlineMath math="N" /> と <InlineMath math="M/N" /> がともにネーター加群であることは同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="M" /> がネーターとする。<InlineMath math="N" /> の部分加群の増大列は <InlineMath math="M" /> の部分加群の増大列なので停止する。<InlineMath math="M/N" /> の部分加群は対応定理（§10.2 の備考）により <InlineMath math="L/N" />（<InlineMath math="N \subset L \subset M" />）と書け、この対応は包含関係を保つので、<InlineMath math="M/N" /> の増大列は <InlineMath math="M" /> の増大列に対応し、停止する。</p>
                <p className="mt-2">逆に <InlineMath math="N" /> と <InlineMath math="M/N" /> がネーターとし、<InlineMath math="M_1 \subset M_2 \subset \cdots" /> を <InlineMath math="M" /> の部分加群の増大列とする。<InlineMath math="M_i \cap N" /> は <InlineMath math="N" /> の、<InlineMath math="(M_i + N)/N" /> は <InlineMath math="M/N" /> の増大列なので、ある <InlineMath math="n" /> から先でともに一定になる。<InlineMath math="i \geq n" /> とし、<InlineMath math="A = M_n \subset B = M_i" /> とおくと、<InlineMath math="A \cap N = B \cap N" />、<InlineMath math="A + N = B + N" /> である。<InlineMath math="b \in B" /> は <InlineMath math="b \in A + N" /> なので <InlineMath math="b = a + x" />（<InlineMath math="a \in A" />、<InlineMath math="x \in N" />）と書け、<InlineMath math="x = b - a \in B \cap N = A \cap N" /> である。よって <InlineMath math="b = a + x \in A" /> で、<InlineMath math="B = A" />、すなわち <InlineMath math="M_i = M_n" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                この命題を使うと、<InlineMath math="R^n" /> のネーター性を <InlineMath math="R" /> のネーター性に帰着できます。以下では可換なネーター環を考えます。
            </p>

            <ContentBox type="theorem" title="Theorem 10.4-1 (ネーター環上の有限生成加群)">
                <p><InlineMath math="R" /> を可換なネーター環とする。有限生成 <InlineMath math="R" />-加群はネーター加群であり、特にその部分加群はすべて有限生成である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>まず <InlineMath math="R^n" /> がネーター加群であることを <InlineMath math="n" /> についての帰納法で示す。<InlineMath math="R" />-加群 <InlineMath math="R" /> の部分加群はイデアルなので、Theorem 9.2-1 より <InlineMath math="R" /> はネーター加群である。<InlineMath math="n \geq 2" /> とし、最後の成分への射影 <InlineMath math="p : R^n \to R" /> を考える。<InlineMath math="p" /> は全射準同型で、<InlineMath math="\ker p = R^{n-1} \oplus 0 \cong R^{n-1}" /> である。準同型定理より <InlineMath math="R^n/\ker p \cong R" /> であり、帰納法の仮定と Proposition 10.4-2 より <InlineMath math="R^n" /> はネーター加群である。</p>
                <p className="mt-2"><InlineMath math="M" /> が <InlineMath math="n" /> 個の元で生成されるなら、Proposition 10.3-2 より <InlineMath math="M \cong R^n/K" /> と書けるので、Proposition 10.4-2 より <InlineMath math="M" /> はネーター加群である。後半は Proposition 10.4-1 による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="R" /> がネーター環でなければ、有限生成加群の部分加群は有限生成とは限りません。
            </p>

            <ContentBox type="example" title="Example 10.4-3 (有限生成でない部分加群)">
                <p>体 <InlineMath math="k" /> 上の <InlineMath math="R = k[x_1, x_2, \ldots]" /> を <InlineMath math="R" />-加群とみると、<InlineMath math="R = R \cdot 1" /> は巡回加群、特に有限生成である。しかしその部分加群 <InlineMath math="I = (x_1, x_2, \ldots)" /> は有限生成でない（Example 9.2-2）。よって Theorem 10.4-1 で <InlineMath math="R" /> がネーター環であるという仮定は外せない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                降鎖条件を課した加群も同様に考えられ、群論の組成列と似た理論が展開されます。
            </p>

            <ContentBox type="remark" title="アルティン加群と組成列">
                <p>部分加群の減少列が常に停止する加群を<b>アルティン加群</b>（Artinian module）といいます。ネーター加群でありアルティン加群でもある加群は、部分加群の列 <InlineMath math="0 = M_0 \subsetneq M_1 \subsetneq \cdots \subsetneq M_\ell = M" /> で各商 <InlineMath math="M_i/M_{i-1}" /> が <InlineMath math="0" /> 以外の真の部分加群をもたないもの（<b>組成列</b>）をもち、その長さ <InlineMath math="\ell" /> と商の同型類は組成列の取り方によりません（ジョルダン・ヘルダーの定理）。これは 3-8 群論II 第 6 章の群の組成列の理論と同じ形をしています。体上のベクトル空間では、組成列の長さは次元にほかなりません。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節の内容をまとめます。
            </p>

            <ContentBox type="note" title="§10.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>部分加群の昇鎖条件を満たす加群をネーター加群といい、これはすべての部分加群が有限生成であることと同値である。</li>
                    <li><InlineMath math="M" /> がネーターであることは、部分加群 <InlineMath math="N" /> と商 <InlineMath math="M/N" /> がともにネーターであることと同値である。</li>
                    <li>可換なネーター環上の有限生成加群はネーター加群であり、その部分加群は有限生成である。</li>
                    <li><InlineMath math="\mathbb{Q}" /> はネーター <InlineMath math="\mathbb{Z}" />-加群でなく、非ネーター環上では有限生成加群の部分加群が有限生成とは限らない。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
