import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function Reducibility() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の節のライスの定理の証明では、停止問題の答えを、別の問題の答えに言い換えました。一方が解ければもう一方も解ける、という関係です。この言い換えを定義として取り出すと、解けない問題どうしの難しさを比較できるようになります。</p>

            <p className="leading-relaxed">比較の仕方には2つあります。質問を1回だけ言い換える方法と、相手の問題を何度でも自由に質問できる方法です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">多対一簡約</h2>

            <p className="leading-relaxed">1つ目は、入力を変換して、相手の問題の1回の質問にする方法です。</p>

            <ContentBox type="definition" title="Definition 2.4-1 (多対一簡約)">
                <p><InlineMath math="A, B \subseteq \mathbb{N}" /> に対し、全域の再帰関数 <InlineMath math="f" /> で、すべての <InlineMath math="x" /> について <InlineMath math="x \in A \iff f(x) \in B" /> となるものがあるとき、<InlineMath math="A" /> は <InlineMath math="B" /> に<b>多対一簡約可能</b>（many-one reducible、<InlineMath math="m" /> 簡約可能）であるといい、<InlineMath math="A \leq_m B" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.4-1 (停止集合からの簡約)">
                <p><InlineMath math="x \in K" /> のときすべての入力で停止し、そうでないときどこでも停止しない機械の番号を <InlineMath math="r(x)" /> とする。これはパラメータ定理で作れる。<InlineMath math="x \in K \iff W_{r(x)} \neq \emptyset" /> だから、<InlineMath math="K \leq_m \{ e : W_e \neq \emptyset \}" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed"><InlineMath math="A \leq_m B" /> は、<InlineMath math="A" /> の難しさが <InlineMath math="B" /> 以下であることを表します。そう読んでよい理由が次の命題です。</p>

            <ContentBox type="proposition" title="Proposition 2.4-1 (簡約と伝播)">
                <p><InlineMath math="A \leq_m B" /> とする。<InlineMath math="B" /> が再帰的ならば <InlineMath math="A" /> も再帰的であり、<InlineMath math="B" /> が再帰的可算ならば <InlineMath math="A" /> も再帰的可算である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f" /> を簡約の関数とする。<InlineMath math="\chi_A = \chi_B \circ f" /> だから、前半が従う。後半は、<InlineMath math="B = \mathrm{dom} \, g" /> とすると <InlineMath math="A = \mathrm{dom} (g \circ f)" /> となることによる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">対偶をとると、<InlineMath math="A" /> が再帰的でなければ <InlineMath math="B" /> も再帰的でありません。決定不可能性の証明は、停止集合から目的の問題への簡約を作る、という形になります。再帰的可算集合の中には、最も難しいものがあります。</p>

            <ContentBox type="proposition" title="Proposition 2.4-2 (完全性)">
                <p>再帰的可算集合 <InlineMath math="A" /> はすべて <InlineMath math="A \leq_m K" /> をみたす。この性質をもつ再帰的可算集合を <b><InlineMath math="m" /> 完全</b>（<InlineMath math="m" />-complete）という。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="A = \mathrm{dom} \, g" /> とする。<InlineMath math="h(x, y) \simeq g(x)" />（<InlineMath math="y" /> によらない）は部分再帰的なので、パラメータ定理により <InlineMath math="\varphi_{r(x)}(y) \simeq g(x)" /> となる原始再帰関数 <InlineMath math="r" /> がある。<InlineMath math="x \in A" /> なら <InlineMath math="\varphi_{r(x)}" /> はすべての入力で定義され、とくに <InlineMath math="r(x) \in K" /> である。<InlineMath math="x \notin A" /> ならどこでも定義されず、<InlineMath math="r(x) \notin K" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">完全性が意味することを、定理の判定という身近な例で見ます。</p>

            <ContentBox type="example" title="Example 2.4-2 (定理の判定)">
                <p>公理が決定可能な理論の定理の番号の全体は再帰的可算なので、<InlineMath math="K" /> に <InlineMath math="m" /> 簡約できる。「証明を順に探して、見つかれば停止する機械」を作り、それが停止するかを問えばよい。停止問題が解ければ、この種の問題はすべて解ける。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">チューリング簡約</h2>

            <p className="leading-relaxed"><InlineMath math="K" /> と、その補集合を比べます。一方の答えが分かれば、否定するだけで他方の答えが分かります。しかし多対一簡約では、答えを否定する操作が使えません。そこで、相手の問題に自由に質問できる機械を考えます。</p>

            <ContentBox type="definition" title="Definition 2.4-2 (神託機械)">
                <p>レジスタ機械に、次の命令を加える。</p>
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\mathrm{ask}(i, k, l)" />：<InlineMath math="r_i" /> の値が <InlineMath math="B" /> に属せば命令 <InlineMath math="k" /> へ、属さなければ命令 <InlineMath math="l" /> へ進む。</li>
                </ul>
                <p className="mt-2">このプログラムを<b>神託機械</b>（oracle machine）といい、集合 <InlineMath math="B" /> を<b>神託</b>（oracle）という。命令の列の符号を番号 <InlineMath math="e" /> として、神託 <InlineMath math="B" /> のもとで計算される部分関数を <InlineMath math="\Phi_e^B" /> と書く。<InlineMath math="A" /> の特性関数がある <InlineMath math="\Phi_e^B" /> に一致するとき、<InlineMath math="A" /> は <InlineMath math="B" /> に<b>チューリング簡約可能</b>（Turing reducible）、または <InlineMath math="B" /> において再帰的であるといい、<InlineMath math="A \leq_T B" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.4-3 (補集合)">
                <p>命令 <InlineMath math="0" /> を <InlineMath math="\mathrm{ask}(1, 2, 1)" />、命令 <InlineMath math="1" /> を <InlineMath math="\mathrm{inc}(0, 2)" /> とする（命令 <InlineMath math="2" /> はない）。<InlineMath math="x \in B" /> なら出力は <InlineMath math="0" />、<InlineMath math="x \notin B" /> なら <InlineMath math="1" /> である。したがって <InlineMath math="B" /> の補集合 <InlineMath math="\overline{B}" /> は <InlineMath math="\overline{B} \leq_T B" /> をみたす。とくに <InlineMath math="\overline{K} \leq_T K" /> だが、<InlineMath math="\overline{K}" /> は再帰的可算でないので <InlineMath math="\overline{K} \leq_m K" /> ではない。</p>
            </ContentBox>

            <p className="leading-relaxed">神託は無限の情報ですが、停止する計算が参照するのは有限個の値だけです。この事実が、以後の議論の土台になります。</p>

            <ContentBox type="lemma" title="Lemma 2.4-1 (使用原理)">
                <p>原始再帰的述語 <InlineMath math="T^{\ast}(e, x, s, \sigma)" /> で、次をみたすものがある。ここで <InlineMath math="\sigma" /> は <InlineMath math="0" /> と <InlineMath math="1" /> の有限列の符号で、<InlineMath math="\sigma \subset \chi_B" /> は <InlineMath math="\sigma" /> が <InlineMath math="\chi_B" /> の始切片であることを表す。</p>
                <BlockMath math="\Phi_e^B(x) \downarrow \iff \exists s, \sigma \, (T^{\ast}(e, x, s, \sigma), \ \sigma \subset \chi_B)" />
                <p className="mt-2">また、停止する計算の出力は <InlineMath math="s" /> から原始再帰的に読み取れる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="T^{\ast}(e, x, s, \sigma)" /> を「<InlineMath math="s" /> は、番号 <InlineMath math="e" /> のプログラムの停止する計算の時点表示の列の符号であり、各 <InlineMath math="\mathrm{ask}" /> 命令では、質問する値が <InlineMath math="\sigma" /> の長さより小さく、分岐は <InlineMath math="\sigma" /> の対応する成分に従っている」と定める。列の各隣接2項の関係は有界な操作で検査できるので、これは原始再帰的である。神託 <InlineMath math="B" /> のもとで停止する計算は有限回しか質問しないので、十分長い始切片 <InlineMath math="\sigma" /> をとれば述語が成り立つ。逆に、述語と <InlineMath math="\sigma \subset \chi_B" /> が成り立てば、<InlineMath math="s" /> は神託 <InlineMath math="B" /> のもとでの計算そのものである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">使用原理が実際の計算で何を意味するかを確かめます。</p>

            <ContentBox type="example" title="Example 2.4-4 (同じ計算が使える範囲)">
                <p><InlineMath math="\Phi_e^B(x)" /> の計算が <InlineMath math="B" /> の <InlineMath math="100" /> 未満の部分にしか質問しないなら、<InlineMath math="100" /> 未満で <InlineMath math="B" /> と一致する任意の集合 <InlineMath math="C" /> について <InlineMath math="\Phi_e^C(x) = \Phi_e^B(x)" /> である。この上限を計算の<b>使用</b>（use）という。</p>
            </ContentBox>

            <p className="leading-relaxed">使用原理を前提にすると、チューリング簡約が順序として振る舞うことが確かめられます。</p>

            <ContentBox type="proposition" title="Proposition 2.4-3 (チューリング簡約の性質)">
                <p><InlineMath math="\leq_T" /> は反射的かつ推移的である。<InlineMath math="A \leq_m B" /> ならば <InlineMath math="A \leq_T B" /> である。また、<InlineMath math="B" /> が再帰的で <InlineMath math="A \leq_T B" /> ならば、<InlineMath math="A" /> は再帰的である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>反射性は、入力を1回質問する機械による。推移性は、<InlineMath math="B" /> への質問を、<InlineMath math="B" /> を <InlineMath math="C" /> から計算する部分プログラムの呼び出しに置き換えれば得られる。部分プログラムは <InlineMath math="B" /> の特性関数を計算するので必ず停止する。<InlineMath math="A \leq_m B" /> なら <InlineMath math="f(x)" /> を計算して1回質問すればよい。最後の主張は、質問を <InlineMath math="B" /> の判定アルゴリズムに置き換えれば、神託なしの計算になることによる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">2つの簡約は、目的に応じて使い分けます。</p>

            <ContentBox type="remark" title="2つの簡約の使い分け">
                <p>多対一簡約は、質問が1回で、答えをそのまま返すという強い制限があります。そのため、再帰的可算性のような細かい区別を保ちます。チューリング簡約は計算可能性だけを問うので、より粗く、集合と補集合を同じ難しさとみなします。次の節の次数は、チューリング簡約による分類です。</p>
            </ContentBox>

            <p className="leading-relaxed">簡約の言葉がそろったので、次の節では次数の構造に進みます。</p>

            <ContentBox type="note" title="§2.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="A \leq_m B" /> は1回の質問への言い換えで、再帰性と再帰的可算性を下へ伝える。</li>
                    <li><InlineMath math="K" /> は再帰的可算集合の中で <InlineMath math="m" /> 完全である。</li>
                    <li><InlineMath math="A \leq_T B" /> は神託機械による簡約で、停止する計算は神託の有限部分しか使わない。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
